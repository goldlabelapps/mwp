<?php
/**
 * Modern WordPress Share QR Code Generation Service.
 *
 * Implements a sovereign, self-contained SVG QR code generator in pure PHP
 * with zero external dependencies, network calls, or third-party tracking.
 *
 * @package ModernWordPress\Share\Services
 */

declare(strict_types=1);

namespace ModernWordPress\Share\Services;

/**
 * Class QrCodeService
 */
final class QrCodeService {

	/**
	 * Maximum supported byte length for QR Version 10 (Level L).
	 */
	public const MAX_SUPPORTED_LENGTH = 271;

	/**
	 * Singleton instance holder.
	 *
	 * @var self|null
	 */
	private static ?self $instance = null;

	/**
	 * Galois field exponentiation table cache.
	 *
	 * @var array<int, int>|null
	 */
	private static ?array $gf_exp = null;

	/**
	 * Galois field logarithm table cache.
	 *
	 * @var array<int, int>|null
	 */
	private static ?array $gf_log = null;

	/**
	 * Private constructor.
	 */
	private function __construct() {
		self::init_galois_field();
	}

	/**
	 * Retrieve singleton instance.
	 *
	 * @return self
	 */
	public static function get_instance(): self {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Initialise Galois Field GF(256) log and exp tables.
	 *
	 * @return void
	 */
	private static function init_galois_field(): void {
		if ( null !== self::$gf_exp && null !== self::$gf_log ) {
			return;
		}

		self::$gf_exp = array_fill( 0, 512, 0 );
		self::$gf_log = array_fill( 0, 256, 0 );

		$x = 1;
		for ( $i = 0; $i < 255; $i++ ) {
			self::$gf_exp[ $i ] = $x;
			self::$gf_log[ $x ] = $i;
			$x                  = $x << 1;
			if ( $x & 0x100 ) {
				$x ^= 0x11D;
			}
		}

		for ( $i = 255; $i < 512; $i++ ) {
			self::$gf_exp[ $i ] = self::$gf_exp[ $i - 255 ];
		}
	}

	/**
	 * Generate an accessible SVG vector QR code for the given text.
	 *
	 * @param string $text Content or URL to encode.
	 * @param int    $size Pixel width/height dimension for rendered SVG.
	 * @param string $label Accessible description for screen readers.
	 * @return string Inline SVG mark-up.
	 */
	public function generate_svg( string $text, int $size = 200, string $label = 'Scan to view on mobile' ): string {
		$clean_text = trim( $text );
		if ( '' === $clean_text ) {
			return '';
		}

		if ( strlen( $clean_text ) > self::MAX_SUPPORTED_LENGTH ) {
			$clean_text = substr( $clean_text, 0, self::MAX_SUPPORTED_LENGTH );
		}

		$matrix    = $this->build_matrix( $clean_text );
		$dim       = count( $matrix );
		$margin    = 4;
		$total_dim = $dim + ( $margin * 2 );

		$path_data = '';
		for ( $r = 0; $r < $dim; $r++ ) {
			for ( $c = 0; $c < $dim; $c++ ) {
				if ( ! empty( $matrix[ $r ][ $c ] ) ) {
					$x          = $c + $margin;
					$y          = $r + $margin;
					$path_data .= "M{$x},{$y}h1v1h-1z ";
				}
			}
		}

		$escaped_label = esc_attr( $label );

		return sprintf(
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %1$d %1$d" width="%2$d" height="%2$d" class="mwp-share-qr-svg" role="img" aria-label="%3$s"><title>%3$s</title><rect width="100%%" height="100%%" fill="#ffffff" rx="4"/><path d="%4$s" fill="#000000"/></svg>',
			$total_dim,
			$size,
			$escaped_label,
			trim( $path_data )
		);
	}

	/**
	 * Construct a boolean QR matrix for given text.
	 *
	 * @param string $text Text to encode.
	 * @return array<int, array<int, bool>>
	 */
	public function build_matrix( string $text ): array {
		$len        = strlen( $text );
		$capacities = array(
			1  => 17,
			2  => 32,
			3  => 53,
			4  => 78,
			5  => 106,
			6  => 134,
			7  => 154,
			8  => 192,
			9  => 230,
			10 => 271,
		);

		$version = 1;
		foreach ( $capacities as $v => $cap ) {
			if ( $len <= $cap ) {
				$version = $v;
				break;
			}
		}

		$dim      = 17 + ( $version * 4 );
		$matrix   = array_fill( 0, $dim, array_fill( 0, $dim, null ) );
		$reserved = array_fill( 0, $dim, array_fill( 0, $dim, false ) );

		// 1. Finder patterns at 3 corners.
		$this->place_finder( $matrix, $reserved, 0, 0 );
		$this->place_finder( $matrix, $reserved, $dim - 7, 0 );
		$this->place_finder( $matrix, $reserved, 0, $dim - 7 );

		// 2. Timing patterns.
		for ( $i = 8; $i < $dim - 8; $i++ ) {
			$val = ( 0 === $i % 2 );
			if ( null === $matrix[6][ $i ] ) {
				$matrix[6][ $i ]   = $val;
				$reserved[6][ $i ] = true;
			}
			if ( null === $matrix[ $i ][6] ) {
				$matrix[ $i ][6]   = $val;
				$reserved[ $i ][6] = true;
			}
		}

		// 3. Alignment patterns for Version 2 and above.
		$align_table = array(
			2  => array( 6, 18 ),
			3  => array( 6, 22 ),
			4  => array( 6, 26 ),
			5  => array( 6, 30 ),
			6  => array( 6, 34 ),
			7  => array( 6, 22, 38 ),
			8  => array( 6, 24, 42 ),
			9  => array( 6, 26, 46 ),
			10 => array( 6, 28, 50 ),
		);

		if ( isset( $align_table[ $version ] ) ) {
			$positions = $align_table[ $version ];
			foreach ( $positions as $r ) {
				foreach ( $positions as $c ) {
					if ( $reserved[ $r ][ $c ] ) {
						continue;
					}
					$this->place_alignment( $matrix, $reserved, $r, $c );
				}
			}
		}

		// 4. Reserve format information zones.
		for ( $i = 0; $i < 9; $i++ ) {
			$reserved[8][ $i ] = true;
			$reserved[ $i ][8] = true;
		}
		for ( $i = $dim - 8; $i < $dim; $i++ ) {
			$reserved[8][ $i ] = true;
			$reserved[ $i ][8] = true;
		}
		$matrix[8][ $dim - 8 ]   = true; // Fixed dark module.
		$reserved[8][ $dim - 8 ] = true;

		// 5. Data encoding in Byte mode.
		$bit_stream  = '0100'; // Byte mode indicator.
		$bit_stream .= str_pad( decbin( $len ), 8, '0', STR_PAD_LEFT );
		for ( $i = 0; $i < $len; $i++ ) {
			$bit_stream .= str_pad( decbin( ord( $text[ $i ] ) ), 8, '0', STR_PAD_LEFT );
		}
		$bit_stream .= '0000'; // Terminator.
		$rem         = strlen( $bit_stream ) % 8;
		if ( 0 !== $rem ) {
			$bit_stream .= str_repeat( '0', 8 - $rem );
		}

		$data_codewords_count = array(
			1  => 19,
			2  => 34,
			3  => 55,
			4  => 80,
			5  => 108,
			6  => 136,
			7  => 156,
			8  => 194,
			9  => 232,
			10 => 274,
		)[ $version ];

		$ec_codewords_count = array(
			1  => 7,
			2  => 10,
			3  => 15,
			4  => 20,
			5  => 26,
			6  => 36,
			7  => 40,
			8  => 48,
			9  => 54,
			10 => 64,
		)[ $version ];

		$pad_bytes   = array( '11101100', '00010001' );
		$needed_bits = ( $data_codewords_count * 8 ) - strlen( $bit_stream );
		$pad_idx     = 0;
		while ( $needed_bits > 0 ) {
			$chunk        = $pad_bytes[ $pad_idx % 2 ];
			$bit_stream  .= $chunk;
			$needed_bits -= strlen( $chunk );
			++$pad_idx;
		}

		$data_bytes = array();
		$stream_len = strlen( $bit_stream );
		for ( $i = 0; $i < $stream_len; $i += 8 ) {
			$data_bytes[] = (int) bindec( substr( $bit_stream, $i, 8 ) );
		}

		$ec_bytes      = $this->calculate_reed_solomon( $data_bytes, $ec_codewords_count );
		$all_codewords = array_merge( $data_bytes, $ec_bytes );

		$final_bits = '';
		foreach ( $all_codewords as $byte ) {
			$final_bits .= str_pad( decbin( $byte ), 8, '0', STR_PAD_LEFT );
		}

		// 6. Place data into matrix in zigzag 2-column paths.
		$bit_idx    = 0;
		$total_bits = strlen( $final_bits );
		$up         = true;

		for ( $right = $dim - 1; $right > 0; $right -= 2 ) {
			if ( 6 === $right ) {
				--$right; // Skip vertical timing column.
			}
			$rows = $up ? range( $dim - 1, 0 ) : range( 0, $dim - 1 );
			foreach ( $rows as $r ) {
				foreach ( array( $right, $right - 1 ) as $c ) {
					if ( ! $reserved[ $r ][ $c ] ) {
						$bit = ( $bit_idx < $total_bits ) ? ( '1' === $final_bits[ $bit_idx ] ) : false;
						++$bit_idx;
						// Apply Mask 0: (r + c) % 2 === 0.
						$mask               = ( 0 === ( $r + $c ) % 2 );
						$matrix[ $r ][ $c ] = $bit ^ $mask;
					}
				}
			}
			$up = ! $up;
		}

		// 7. Format info for Level L with Mask 0 (0b111011111000100).
		$format_bits = 0x77C4;
		$bits_array  = array();
		for ( $i = 0; $i < 15; $i++ ) {
			$bits_array[ $i ] = 0 !== ( ( $format_bits >> ( 14 - $i ) ) & 1 );
		}

		for ( $i = 0; $i <= 5; $i++ ) {
			$matrix[8][ $i ] = $bits_array[ $i ];
		}
		$matrix[8][7] = $bits_array[6];
		$matrix[8][8] = $bits_array[7];
		$matrix[7][8] = $bits_array[8];
		for ( $i = 9; $i < 15; $i++ ) {
			$matrix[ 14 - $i ][8] = $bits_array[ $i ];
		}

		for ( $i = 0; $i < 7; $i++ ) {
			$matrix[ $dim - 1 - $i ][8] = $bits_array[ $i ];
		}
		for ( $i = 7; $i < 15; $i++ ) {
			$matrix[8][ $dim - 15 + $i ] = $bits_array[ $i ];
		}

		// Resulting QR matrix.
		return $matrix;
	}

	/**
	 * Place 7x7 finder pattern with 1-module clear separator.
	 *
	 * @param array<int, array<int, bool|null>> $matrix Matrix reference.
	 * @param array<int, array<int, bool>>      $reserved Reservation map reference.
	 * @param int                               $start_c Starting column.
	 * @param int                               $start_r Starting row.
	 * @return void
	 */
	private function place_finder( array &$matrix, array &$reserved, int $start_c, int $start_r ): void {
		$dim = count( $matrix );
		for ( $r = -1; $r <= 7; $r++ ) {
			for ( $c = -1; $c <= 7; $c++ ) {
				$curr_r = $start_r + $r;
				$curr_c = $start_c + $c;
				if ( $curr_r < 0 || $curr_r >= $dim || $curr_c < 0 || $curr_c >= $dim ) {
					continue;
				}
				$is_black = ( $r >= 0 && $r <= 6 && ( 0 === $c || 6 === $c ) ) ||
							( $c >= 0 && $c <= 6 && ( 0 === $r || 6 === $r ) ) ||
							( $r >= 2 && $r <= 4 && $c >= 2 && $c <= 4 );

				$matrix[ $curr_r ][ $curr_c ]   = $is_black;
				$reserved[ $curr_r ][ $curr_c ] = true;
			}
		}
	}

	/**
	 * Place 5x5 alignment pattern.
	 *
	 * @param array<int, array<int, bool|null>> $matrix Matrix reference.
	 * @param array<int, array<int, bool>>      $reserved Reservation map reference.
	 * @param int                               $center_r Center row.
	 * @param int                               $center_c Center column.
	 * @return void
	 */
	private function place_alignment( array &$matrix, array &$reserved, int $center_r, int $center_c ): void {
		for ( $r = -2; $r <= 2; $r++ ) {
			for ( $c = -2; $c <= 2; $c++ ) {
				$curr_r   = $center_r + $r;
				$curr_c   = $center_c + $c;
				$is_black = ( 2 === abs( $r ) || 2 === abs( $c ) || ( 0 === $r && 0 === $c ) );

				$matrix[ $curr_r ][ $curr_c ]   = $is_black;
				$reserved[ $curr_r ][ $curr_c ] = true;
			}
		}
	}

	/**
	 * Calculate Reed-Solomon error correction codewords over GF(256).
	 *
	 * @param array<int, int> $data Data codewords.
	 * @param int             $ec_count Number of error correction codewords required.
	 * @return array<int, int>
	 */
	private function calculate_reed_solomon( array $data, int $ec_count ): array {
		self::init_galois_field();
		$exp = (array) self::$gf_exp;
		$log = (array) self::$gf_log;

		$gen = array( 1 );
		for ( $i = 0; $i < $ec_count; $i++ ) {
			$gen_count = count( $gen );
			$next      = array_fill( 0, $gen_count + 1, 0 );
			for ( $j = 0; $j < $gen_count; $j++ ) {
				$next[ $j ]     ^= $gen[ $j ];
				$next[ $j + 1 ] ^= ( 0 === $gen[ $j ] ) ? 0 : $exp[ $log[ $gen[ $j ] ] + $i ];
			}
			$gen = $next;
		}

		$data_count = count( $data );
		$gen_count  = count( $gen );
		$res        = array_merge( $data, array_fill( 0, $ec_count, 0 ) );
		for ( $i = 0; $i < $data_count; $i++ ) {
			$coef = $res[ $i ];
			if ( 0 !== $coef ) {
				for ( $j = 0; $j < $gen_count; $j++ ) {
					$term            = ( 0 === $gen[ $j ] ) ? 0 : $exp[ ( $log[ $gen[ $j ] ] + $log[ $coef ] ) % 255 ];
					$res[ $i + $j ] ^= $term;
				}
			}
		}

		return array_slice( $res, $data_count );
	}
}
