( function ( wp ) {
	'use strict';

	const { registerPlugin } = wp.plugins;
	const { createElement: el } = wp.element;
	const { useSelect, useDispatch } = wp.data;
	const { SelectControl, TextControl } = wp.components;
	const { __ } = wp.i18n;
	const PluginDocumentSettingPanel =
		( wp.editor && wp.editor.PluginDocumentSettingPanel ) ||
		( wp.editPost && wp.editPost.PluginDocumentSettingPanel );

	if ( ! PluginDocumentSettingPanel ) {
		return;
	}

	function ChapterMetadataPanel() {
		const { postType, meta, books } = useSelect( function ( select ) {
			const editor = select( 'core/editor' );
			const core = select( 'core' );
			const bookRecords = core.getEntityRecords( 'postType', 'book', {
				per_page: -1,
				status: [ 'publish', 'draft' ],
				orderby: 'title',
				order: 'asc',
			} );

			return {
				postType: editor.getCurrentPostType(),
				meta: editor.getEditedPostAttribute( 'meta' ) || {},
				books: Array.isArray( bookRecords ) ? bookRecords : [],
			};
		}, [] );

		const { editPost } = useDispatch( 'core/editor' );

		if ( postType !== 'chapter' ) {
			return null;
		}

		function updateMeta( key, value ) {
			editPost( { meta: { [ key ]: value } } );
		}

		const bookOptions = [
			{ label: __( 'Select Book', 'mwp-publishing' ), value: '0' },
		].concat(
			books.map( function ( book ) {
				return {
					label: book.title && book.title.rendered ? book.title.rendered : String( book.id ),
					value: String( book.id ),
				};
			} )
		);

		return el(
			PluginDocumentSettingPanel,
			{
				name: 'mwp-chapter-metadata',
				title: __( 'Chapter Metadata', 'mwp-publishing' ),
				className: 'mwp-chapter-metadata-panel',
			},
			el( SelectControl, {
				label: __( 'Book', 'mwp-publishing' ),
				value: meta._mwp_chapter_book_id ? String( meta._mwp_chapter_book_id ) : '0',
				options: bookOptions,
				onChange: function ( val ) {
					const parsed = parseInt( val, 10 );
					updateMeta( '_mwp_chapter_book_id', Number.isNaN( parsed ) ? 0 : parsed );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Subheader (Meta Description)', 'mwp-publishing' ),
				value: meta._mwp_chapter_subheader || '',
				onChange: function ( val ) {
					editPost( {
						excerpt: val,
						meta: { _mwp_chapter_subheader: val },
					} );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Order', 'mwp-publishing' ),
				type: 'number',
				value: meta._mwp_chapter_order !== undefined ? String( meta._mwp_chapter_order ) : '0',
				onChange: function ( val ) {
					const parsed = parseInt( val, 10 );
					const order = Number.isNaN( parsed ) ? 0 : Math.max( 0, parsed );
					editPost( {
						menu_order: order,
						meta: { _mwp_chapter_order: order },
					} );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Icon URL (defaults to site favicon)', 'mwp-publishing' ),
				type: 'url',
				value: meta._mwp_chapter_icon || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_chapter_icon', val );
				},
				__nextHasNoMarginBottom: true,
			} ),
			el( TextControl, {
				label: __( 'Source File', 'mwp-publishing' ),
				value: meta._mwp_chapter_source_file || '',
				onChange: function ( val ) {
					updateMeta( '_mwp_chapter_source_file', val );
				},
				__nextHasNoMarginBottom: true,
			} )
		);
	}

	registerPlugin( 'mwp-publishing-chapter-metadata', {
		render: ChapterMetadataPanel,
	} );
} )( window.wp );
