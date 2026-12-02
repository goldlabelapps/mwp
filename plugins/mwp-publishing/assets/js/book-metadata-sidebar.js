( function ( wp ) {
	'use strict';

	const { registerPlugin } = wp.plugins;
	const { createElement: el } = wp.element;
	const { useSelect, useDispatch } = wp.data;
	const { TextControl, TextareaControl, ToggleControl } = wp.components;
	const { __ } = wp.i18n;
	const PluginDocumentSettingPanel =
		( wp.editor && wp.editor.PluginDocumentSettingPanel ) ||
		( wp.editPost && wp.editPost.PluginDocumentSettingPanel );

	if ( ! PluginDocumentSettingPanel ) {
		return;
	}

	function BookMetadataPanel() {
		const { postType, meta } = useSelect( function ( select ) {
			const editor = select( 'core/editor' );
			return {
				postType: editor.getCurrentPostType(),
				meta: editor.getEditedPostAttribute( 'meta' ) || {},
			};
		}, [] );

		const { editPost } = useDispatch( 'core/editor' );

		if ( postType !== 'book' ) {
			return null;
		}

		function updateMeta( key, value ) {
			editPost( { meta: { [ key ]: value } } );
		}

		return el(
			PluginDocumentSettingPanel,
			{
				name: 'mwp-book-metadata',
				title: __( 'Book Metadata', 'mwp-publishing' ),
				className: 'mwp-book-metadata-panel',
			},
			el( TextControl, {
				label: __( 'Subtitle', 'mwp-publishing' ),
				value: meta._mwp_book_subtitle || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_subtitle', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Author', 'mwp-publishing' ),
				value: meta._mwp_book_author || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_author', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Publisher', 'mwp-publishing' ),
				value: meta._mwp_book_publisher || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_publisher', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Language', 'mwp-publishing' ),
				value: meta._mwp_book_language || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_language', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Version', 'mwp-publishing' ),
				value: meta._mwp_book_version || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_version', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Year', 'mwp-publishing' ),
				type: 'number',
				value: meta._mwp_book_year ? String( meta._mwp_book_year ) : '',
				onChange: function ( val ) {
					const parsed = parseInt( val, 10 );
					updateMeta( '_mwp_book_year', Number.isNaN( parsed ) ? 0 : parsed );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Status', 'mwp-publishing' ),
				value: meta._mwp_book_status || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_status', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Scrivener Project', 'mwp-publishing' ),
				value: meta._mwp_book_scrivener || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_scrivener', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Chapters Directory', 'mwp-publishing' ),
				value: meta._mwp_book_chapters_directory || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_chapters_directory', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Amazon URL', 'mwp-publishing' ),
				type: 'url',
				value: meta._mwp_book_amazon_url || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_amazon_url', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextareaControl, {
				label: __( 'Table of Contents (JSON)', 'mwp-publishing' ),
				rows: 6,
				value: meta._mwp_book_chapters || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_book_chapters', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( ToggleControl, {
				label: __( 'Zero Code Blocks', 'mwp-publishing' ),
				help: __(
					'Enforce prose-only technical manuscript (zero fenced code blocks).',
					'mwp-publishing'
				),
				checked: Boolean( meta._mwp_book_zero_code_blocks ),
				onChange: function ( val ) {
					updateMeta( '_mwp_book_zero_code_blocks', Boolean( val ) );
				},
				__nextHasNoMarginBottom: true,
			} )
		);
	}

	registerPlugin( 'mwp-publishing-book-metadata', {
		render: BookMetadataPanel,
	} );
} )( window.wp );
