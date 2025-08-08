import type { Schema, Struct } from '@strapi/strapi';

export interface FilesFilesBlocks extends Struct.ComponentSchema {
  collectionName: 'components_files_files_blocks';
  info: {
    displayName: 'FilesBlocks';
    icon: 'archive';
  };
  attributes: {
    description: Schema.Attribute.Text;
    file: Schema.Attribute.Media<'files'>;
    title: Schema.Attribute.String;
  };
}

export interface PostBreadcrumbLink extends Struct.ComponentSchema {
  collectionName: 'components_post_breadcrumb_links';
  info: {
    displayName: 'breadcrumb-link';
    icon: 'bulletList';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Text;
    label: Schema.Attribute.String;
  };
}

export interface PostImageWithCaption extends Struct.ComponentSchema {
  collectionName: 'components_post_image_with_captions';
  info: {
    displayName: 'image-with-caption';
    icon: 'landscape';
  };
  attributes: {
    alt: Schema.Attribute.String & Schema.Attribute.Required;
    caption: Schema.Attribute.String;
    src: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
  };
}

export interface PostRelatedDocument extends Struct.ComponentSchema {
  collectionName: 'components_post_related_documents';
  info: {
    displayName: 'related-document';
    icon: 'archive';
  };
  attributes: {
    description: Schema.Attribute.String;
    files: Schema.Attribute.Component<'files.files-blocks', true>;
    icon: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface PostTag extends Struct.ComponentSchema {
  collectionName: 'components_post_tags';
  info: {
    displayName: 'tag';
    icon: 'priceTag';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedImageBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_image_blocks';
  info: {
    displayName: 'image-block';
    icon: 'landscape';
  };
  attributes: {
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    coverImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'files.files-blocks': FilesFilesBlocks;
      'post.breadcrumb-link': PostBreadcrumbLink;
      'post.image-with-caption': PostImageWithCaption;
      'post.related-document': PostRelatedDocument;
      'post.tag': PostTag;
      'shared.image-block': SharedImageBlock;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
