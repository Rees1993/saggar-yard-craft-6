/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type AssetRelationCriteriaInput = {
  /** Narrows the query results to only assets that have been archived. */
  archived?: boolean | null | undefined;
  credit?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the assets’ creation dates. */
  dateCreated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ files’ last-modified dates. */
  dateModified?: string | null | undefined;
  /** Narrows the query results based on the assets’ last-updated dates. */
  dateUpdated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ filenames. */
  filename?: Array<string | null | undefined> | null | undefined;
  /** Causes the query results to be returned in the order specified by the `id` argument. */
  fixedOrder?: boolean | null | undefined;
  /** Narrows the query results based on the folders the assets belong to, per the folders’ IDs. */
  folderId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on whether the assets have alternative text. */
  hasAlt?: boolean | null | undefined;
  /** Narrows the query results based on the assets’ image heights. */
  height?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ IDs. */
  id?: Array<unknown> | null | undefined;
  /** Narrows the query results based on what kind of image the assets are: `photo`, `illustration`, `screenshot`, `diagram`, `logo`, `document`, or `pattern`. */
  imageType?: Array<string | null | undefined> | null | undefined;
  /** Causes the query results to be returned in reverse order. */
  inReverse?: boolean | null | undefined;
  /** Broadens the query results to include assets from any of the subfolders of the folder specified by `folderId`. */
  includeSubfolders?: boolean | null | undefined;
  /** Narrows the query results based on the assets’ file kinds. */
  kind?: Array<string | null | undefined> | null | undefined;
  /** Determines which site(s) the assets should be queried in, based on their language. */
  language?: Array<string | null | undefined> | null | undefined;
  /** Sets the limit for paginated results. */
  limit?: number | null | undefined;
  /** Narrows the query results to assets that do not relate to the provided element IDs. */
  notRelatedTo?: Array<unknown> | null | undefined;
  /** Sets the offset for paginated results. */
  offset?: number | null | undefined;
  /** Sets the field the returned assets should be ordered by. */
  orderBy?: string | null | undefined;
  /** Narrows the query results based on whether the images are `landscape`, `portrait`, or `square`, by their width and height. */
  orientation?: Array<string | null | undefined> | null | undefined;
  /** Determines which site should be selected when querying multi-site assets. */
  preferSites?: Array<unknown> | null | undefined;
  /** Narrows the query results based on a reference string. */
  ref?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to assets that relate to the provided element IDs. This argument is ignored, if `relatedToAll` is also used. */
  relatedTo?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to *all* of the provided element IDs. Using this argument will cause `relatedTo` argument to be ignored. **This argument is deprecated.** `relatedTo: ["and", ...ids]` should be used instead. */
  relatedToAll?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to an asset list defined with this argument. */
  relatedToAssets?: Array<AssetRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to an entry list defined with this argument. */
  relatedToEntries?: Array<EntryRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to a use list defined with this argument. */
  relatedToUsers?: Array<UserRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the relations based on the field they were created in. */
  relatedViaField?: Array<string | null | undefined> | null | undefined;
  /** Narrows the relations based on the site they were created in. */
  relatedViaSite?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to only assets that match a search query. */
  search?: string | null | undefined;
  /** Defines the default options that should be applied terms within the `search` argument. */
  searchTermOptions?: SearchTermOptions | null | undefined;
  /** Determines which site(s) the assets should be queried in. Defaults to the current (requested) site. */
  site?: Array<string | null | undefined> | null | undefined;
  /** Determines which site(s) the assets should be queried in. Defaults to the current (requested) site. */
  siteId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the unique identifier for an element-site relation. */
  siteSettingsId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the assets’ file sizes (in bytes). */
  size?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ slugs. */
  slug?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ statuses. */
  status?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the assets’ titles. */
  title?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to only assets that have been soft-deleted. */
  trashed?: boolean | null | undefined;
  /** Narrows the query results based on the assets’ UIDs. */
  uid?: Array<string | null | undefined> | null | undefined;
  /** Determines whether only assets with unique IDs should be returned by the query. */
  unique?: boolean | null | undefined;
  /** Narrows the query results based on the user the assets were uploaded by, per the user’s ID. */
  uploader?: unknown;
  /** Narrows the query results based on the assets’ URIs. */
  uri?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the volumes the assets belong to, per the volumes’ handles. */
  volume?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the volumes the assets belong to, per the volumes’ IDs. */
  volumeId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the assets’ image widths. */
  width?: Array<string | null | undefined> | null | undefined;
  /** A list of transform handles to preload. */
  withTransforms?: Array<string | null | undefined> | null | undefined;
};

export type EntryRelationCriteriaInput = {
  admission?: Array<unknown> | null | undefined;
  /** Narrows the query results to only entries that were posted on or after a certain date. */
  after?: string | null | undefined;
  /** Narrows the query results to only entries that are up to a certain distance away from the entry in its structure specified by `ancestorOf`. */
  ancestorDist?: number | null | undefined;
  /** Narrows the query results to only entries that are ancestors of another entry in its structure, provided by its ID. */
  ancestorOf?: number | null | undefined;
  /** Narrows the query results to only entries that have been archived. */
  archived?: boolean | null | undefined;
  artists?: Array<unknown> | null | undefined;
  attribution?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the user group the entries’ authors belong to. */
  authorGroup?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the user group the entries’ authors belong to, per the groups’ IDs. */
  authorGroupId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ authors. */
  authorId?: Array<unknown> | null | undefined;
  /** Narrows the query results to only entries that were posted before a certain date. */
  before?: string | null | undefined;
  body?: Array<unknown> | null | undefined;
  caption?: Array<unknown> | null | undefined;
  contactEmail?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ creation dates. */
  dateCreated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the entries’ last-updated dates. */
  dateUpdated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to only entries that are up to a certain distance away from the entry in its structure specified by `descendantOf`. */
  descendantDist?: number | null | undefined;
  /** Narrows the query results to only entries that are descendants of another entry in its structure provided by its ID. */
  descendantOf?: number | null | undefined;
  /** The drafts’ creator ID */
  draftCreator?: number | null | undefined;
  /** The ID of the draft to return (from the `drafts` table) */
  draftId?: number | null | undefined;
  /** Narrows the query results to only drafts of a given entry. Set to `false` to fetch unpublished drafts. */
  draftOf?: unknown;
  /** Whether draft entries should be returned. */
  drafts?: boolean | null | undefined;
  /** Whether to only return entries that the user has permission to edit. */
  editable?: boolean | null | undefined;
  endDate?: Array<unknown> | null | undefined;
  eventDate?: Array<unknown> | null | undefined;
  exhibition?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ expiry dates. */
  expiryDate?: Array<string | null | undefined> | null | undefined;
  eyebrow?: Array<unknown> | null | undefined;
  featured?: boolean | null | undefined;
  featuredEntries?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the field the entries are contained by. */
  field?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the field the entries are contained by, per the fields’ IDs. */
  fieldId?: Array<unknown> | null | undefined;
  /** Causes the query results to be returned in the order specified by the `id` argument. */
  fixedOrder?: boolean | null | undefined;
  /** Narrows the query results based on whether the entries have any descendants in their structure. */
  hasDescendants?: boolean | null | undefined;
  heading?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ IDs. */
  id?: Array<unknown> | null | undefined;
  image?: Array<unknown> | null | undefined;
  images?: Array<unknown> | null | undefined;
  /** Causes the query results to be returned in reverse order. */
  inReverse?: boolean | null | undefined;
  intro?: Array<unknown> | null | undefined;
  /** Determines which site(s) the entries should be queried in, based on their language. */
  language?: Array<string | null | undefined> | null | undefined;
  latitude?: Array<unknown> | null | undefined;
  /** Narrows the query results based on whether the entries are “leaves” in their structure (entries with no descendants). */
  leaves?: boolean | null | undefined;
  /** Narrows the query results based on the entries’ level within the structure. */
  level?: Array<unknown> | null | undefined;
  /** Sets the limit for paginated results. */
  limit?: number | null | undefined;
  linkField?: Array<unknown> | null | undefined;
  locationName?: Array<unknown> | null | undefined;
  longitude?: Array<unknown> | null | undefined;
  nationality?: Array<unknown> | null | undefined;
  navigation?: Array<unknown> | null | undefined;
  /** Narrows the query results to only the entry that comes immediately after another entry in its structure, provided by its ID. */
  nextSiblingOf?: number | null | undefined;
  /** Narrows the query results to entries that do not relate to the provided element IDs. */
  notRelatedTo?: Array<unknown> | null | undefined;
  /** Sets the offset for paginated results. */
  offset?: number | null | undefined;
  openingHours?: Array<unknown> | null | undefined;
  /** Sets the field the returned entries should be ordered by. */
  orderBy?: string | null | undefined;
  /** Narrows the query results based on the owner element of the entries, per the owners’ IDs. */
  ownerId?: Array<unknown> | null | undefined;
  permanent?: boolean | null | undefined;
  /** Narrows the query results to only entries that are positioned after another entry in its structure, provided by its ID. */
  positionedAfter?: number | null | undefined;
  /** Narrows the query results to only entries that are positioned before another entry in its structure, provided by its ID. */
  positionedBefore?: number | null | undefined;
  /** Narrows the query results based on the entries’ post dates. */
  postDate?: Array<string | null | undefined> | null | undefined;
  /** Determines which site should be selected when querying multi-site entries. */
  preferSites?: Array<unknown> | null | undefined;
  /** Narrows the query results to only the entry that comes immediately before another entry in its structure, provided by its ID. */
  prevSiblingOf?: number | null | undefined;
  /** Narrows the query results based on the primary owner element of the entries, per the owners’ IDs. */
  primaryOwnerId?: Array<unknown> | null | undefined;
  /** Whether provisional drafts should be returned. */
  provisionalDrafts?: boolean | null | undefined;
  quote?: Array<unknown> | null | undefined;
  /** Narrows the query results based on a reference string. */
  ref?: Array<string | null | undefined> | null | undefined;
  relatedEntries?: Array<unknown> | null | undefined;
  /** Narrows the query results to entries that relate to the provided element IDs. This argument is ignored, if `relatedToAll` is also used. */
  relatedTo?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to *all* of the provided element IDs. Using this argument will cause `relatedTo` argument to be ignored. **This argument is deprecated.** `relatedTo: ["and", ...ids]` should be used instead. */
  relatedToAll?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to an asset list defined with this argument. */
  relatedToAssets?: Array<AssetRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to an entry list defined with this argument. */
  relatedToEntries?: Array<EntryRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to a use list defined with this argument. */
  relatedToUsers?: Array<UserRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the relations based on the field they were created in. */
  relatedViaField?: Array<string | null | undefined> | null | undefined;
  /** Narrows the relations based on the site they were created in. */
  relatedViaSite?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to drafts attached to the release with this ID. */
  releaseId?: number | null | undefined;
  /** The revisions’ creator ID */
  revisionCreator?: number | null | undefined;
  /** The ID of the revision to return (from the `revisions` table) */
  revisionId?: number | null | undefined;
  /** The source entry ID that revisions should be returned for. */
  revisionOf?: unknown;
  /** Whether revision entries should be returned. */
  revisions?: boolean | null | undefined;
  /** Narrows the query results to only entries that match a search query. */
  search?: string | null | undefined;
  /** Defines the default options that should be applied terms within the `search` argument. */
  searchTermOptions?: SearchTermOptions | null | undefined;
  /** Narrows the query results based on the section handles the entries belong to. */
  section?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the sections the entries belong to, per the sections’ IDs. */
  sectionId?: Array<unknown> | null | undefined;
  /** Determines which site(s) the entries should be queried in. Defaults to the current (requested) site. */
  site?: Array<string | null | undefined> | null | undefined;
  /** Determines which site(s) the entries should be queried in. Defaults to the current (requested) site. */
  siteId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the unique identifier for an element-site relation. */
  siteSettingsId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ slugs. */
  slug?: Array<string | null | undefined> | null | undefined;
  socialLinks?: Array<unknown> | null | undefined;
  startDate?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ statuses. */
  status?: Array<string | null | undefined> | null | undefined;
  /** Determines which structure data should be joined into the query. */
  structureId?: number | null | undefined;
  summary?: Array<unknown> | null | undefined;
  tagline?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ titles. */
  title?: Array<string | null | undefined> | null | undefined;
  topics?: Array<unknown> | null | undefined;
  /** Narrows the query results to only entries that have been soft-deleted. */
  trashed?: boolean | null | undefined;
  /** Narrows the query results based on the entries’ entry type handles. */
  type?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the entries’ entry types, per the types’ IDs. */
  typeId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the entries’ UIDs. */
  uid?: Array<string | null | undefined> | null | undefined;
  /** Determines whether only entries with unique IDs should be returned by the query. */
  unique?: boolean | null | undefined;
  /** Narrows the query results based on the entries’ URIs. */
  uri?: Array<string | null | undefined> | null | undefined;
  videoUrl?: Array<unknown> | null | undefined;
  visitImage?: Array<unknown> | null | undefined;
  /** Whether canonical entries should be replaced with provisional drafts if those exist. */
  withProvisionalDrafts?: boolean | null | undefined;
  /** Explicitly determines whether the query should join in the structure data. */
  withStructure?: boolean | null | undefined;
};

export type SearchTermOptions = {
  exact?: boolean | null | undefined;
  exclude?: boolean | null | undefined;
  subLeft?: boolean | null | undefined;
  subRight?: boolean | null | undefined;
};

export type UserRelationCriteriaInput = {
  /** Determines which site(s) the users should be affiliated with. */
  affiliatedSite?: Array<string | null | undefined> | null | undefined;
  /** Determines which site(s) the users should be affiliated with. */
  affiliatedSiteId?: Array<unknown> | null | undefined;
  /** Narrows the query results to only users that have been archived. */
  archived?: boolean | null | undefined;
  /** Narrows the query results based on whether the users have uploaded any assets. */
  assetUploaders?: boolean | null | undefined;
  /** Narrows the query results based on whether the users are listed as the author of any entries. */
  authors?: boolean | null | undefined;
  /** Narrows the query results based on the users’ creation dates. */
  dateCreated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ last-updated dates. */
  dateUpdated?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ email addresses. */
  email?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ first names. */
  firstName?: Array<string | null | undefined> | null | undefined;
  /** Causes the query results to be returned in the order specified by the `id` argument. */
  fixedOrder?: boolean | null | undefined;
  /** Narrows the query results based on the users’ full names. */
  fullName?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the user group the users belong to. */
  group?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the user group the users belong to, per the groups’ IDs. */
  groupId?: Array<unknown> | null | undefined;
  /** Narrows the query results to only users that have (or don’t have) a user photo. */
  hasPhoto?: boolean | null | undefined;
  /** Narrows the query results based on the users’ IDs. */
  id?: Array<unknown> | null | undefined;
  /** Causes the query results to be returned in reverse order. */
  inReverse?: boolean | null | undefined;
  /** Determines which site(s) the users should be queried in, based on their language. */
  language?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ last names. */
  lastName?: Array<string | null | undefined> | null | undefined;
  /** Sets the limit for paginated results. */
  limit?: number | null | undefined;
  /** Narrows the query results to users that do not relate to the provided element IDs. */
  notRelatedTo?: Array<unknown> | null | undefined;
  /** Sets the offset for paginated results. */
  offset?: number | null | undefined;
  /** Sets the field the returned users should be ordered by. */
  orderBy?: string | null | undefined;
  /** Determines which site should be selected when querying multi-site users. */
  preferSites?: Array<unknown> | null | undefined;
  /** Narrows the query results based on a reference string. */
  ref?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to users that relate to the provided element IDs. This argument is ignored, if `relatedToAll` is also used. */
  relatedTo?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to *all* of the provided element IDs. Using this argument will cause `relatedTo` argument to be ignored. **This argument is deprecated.** `relatedTo: ["and", ...ids]` should be used instead. */
  relatedToAll?: Array<unknown> | null | undefined;
  /** Narrows the query results to elements that relate to an asset list defined with this argument. */
  relatedToAssets?: Array<AssetRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to an entry list defined with this argument. */
  relatedToEntries?: Array<EntryRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the query results to elements that relate to a use list defined with this argument. */
  relatedToUsers?: Array<UserRelationCriteriaInput | null | undefined> | null | undefined;
  /** Narrows the relations based on the field they were created in. */
  relatedViaField?: Array<string | null | undefined> | null | undefined;
  /** Narrows the relations based on the site they were created in. */
  relatedViaSite?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to only users that match a search query. */
  search?: string | null | undefined;
  /** Defines the default options that should be applied terms within the `search` argument. */
  searchTermOptions?: SearchTermOptions | null | undefined;
  /** Determines which site(s) the users should be queried in. Defaults to the current (requested) site. */
  site?: Array<string | null | undefined> | null | undefined;
  /** Determines which site(s) the users should be queried in. Defaults to the current (requested) site. */
  siteId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the unique identifier for an element-site relation. */
  siteSettingsId?: Array<unknown> | null | undefined;
  /** Narrows the query results based on the users’ slugs. */
  slug?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ statuses. */
  status?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ titles. */
  title?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results to only users that have been soft-deleted. */
  trashed?: boolean | null | undefined;
  /** Narrows the query results based on the users’ UIDs. */
  uid?: Array<string | null | undefined> | null | undefined;
  /** Determines whether only users with unique IDs should be returned by the query. */
  unique?: boolean | null | undefined;
  /** Narrows the query results based on the users’ URIs. */
  uri?: Array<string | null | undefined> | null | undefined;
  /** Narrows the query results based on the users’ usernames. */
  username?: Array<string | null | undefined> | null | undefined;
};

export type ImageFragment = { __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null };

export type LinkFragment = { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
    | { __typename: 'artist_Entry', status: string | null, title: string | null }
    | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'event_Entry', status: string | null, title: string | null }
    | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
    | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'home_Entry', status: string | null, title: string | null }
    | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
    | { __typename: 'page_Entry', status: string | null, title: string | null }
    | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
    | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
    | { __typename: 'topic_Entry', status: string | null, title: string | null }
    | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
   | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null };

type Card_Artist_Entry_Fragment = { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_CtaBlock_Entry_Fragment = { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_Event_Entry_Fragment = { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_Exhibition_Entry_Fragment = { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_GalleryBlock_Entry_Fragment = { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_Home_Entry_Fragment = { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_HoursBlock_Entry_Fragment = { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_ImageBlock_Entry_Fragment = { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_MapBlock_Entry_Fragment = { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_NewsArticle_Entry_Fragment = { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_Page_Entry_Fragment = { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null };

type Card_QuoteBlock_Entry_Fragment = { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_RelatedBlock_Entry_Fragment = { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_SiteSettings_Entry_Fragment = { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_TextBlock_Entry_Fragment = { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_Topic_Entry_Fragment = { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

type Card_VideoBlock_Entry_Fragment = { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null };

export type CardFragment =
  | Card_Artist_Entry_Fragment
  | Card_CtaBlock_Entry_Fragment
  | Card_Event_Entry_Fragment
  | Card_Exhibition_Entry_Fragment
  | Card_GalleryBlock_Entry_Fragment
  | Card_Home_Entry_Fragment
  | Card_HoursBlock_Entry_Fragment
  | Card_ImageBlock_Entry_Fragment
  | Card_MapBlock_Entry_Fragment
  | Card_NewsArticle_Entry_Fragment
  | Card_Page_Entry_Fragment
  | Card_QuoteBlock_Entry_Fragment
  | Card_RelatedBlock_Entry_Fragment
  | Card_SiteSettings_Entry_Fragment
  | Card_TextBlock_Entry_Fragment
  | Card_Topic_Entry_Fragment
  | Card_VideoBlock_Entry_Fragment
;

type Blocks_Artist_Entry_Fragment = { __typename: 'artist_Entry', id: string | null, typeHandle: string };

type Blocks_CtaBlock_Entry_Fragment = { __typename: 'ctaBlock_Entry', heading: string | null, summary: string | null, id: string | null, typeHandle: string, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
      | { __typename: 'artist_Entry', status: string | null, title: string | null }
      | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'event_Entry', status: string | null, title: string | null }
      | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
      | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'home_Entry', status: string | null, title: string | null }
      | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
      | { __typename: 'page_Entry', status: string | null, title: string | null }
      | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
      | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'topic_Entry', status: string | null, title: string | null }
      | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
     | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null };

type Blocks_Event_Entry_Fragment = { __typename: 'event_Entry', id: string | null, typeHandle: string };

type Blocks_Exhibition_Entry_Fragment = { __typename: 'exhibition_Entry', id: string | null, typeHandle: string };

type Blocks_GalleryBlock_Entry_Fragment = { __typename: 'galleryBlock_Entry', heading: string | null, id: string | null, typeHandle: string, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> };

type Blocks_Home_Entry_Fragment = { __typename: 'home_Entry', id: string | null, typeHandle: string };

type Blocks_HoursBlock_Entry_Fragment = { __typename: 'hoursBlock_Entry', heading: string | null, id: string | null, typeHandle: string, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null };

type Blocks_ImageBlock_Entry_Fragment = { __typename: 'imageBlock_Entry', caption: string | null, id: string | null, typeHandle: string, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> };

type Blocks_MapBlock_Entry_Fragment = { __typename: 'mapBlock_Entry', locationName: string | null, latitude: number | null, longitude: number | null, id: string | null, typeHandle: string };

type Blocks_NewsArticle_Entry_Fragment = { __typename: 'newsArticle_Entry', id: string | null, typeHandle: string };

type Blocks_Page_Entry_Fragment = { __typename: 'page_Entry', id: string | null, typeHandle: string };

type Blocks_QuoteBlock_Entry_Fragment = { __typename: 'quoteBlock_Entry', quote: string | null, attribution: string | null, id: string | null, typeHandle: string };

type Blocks_RelatedBlock_Entry_Fragment = { __typename: 'relatedBlock_Entry', heading: string | null, id: string | null, typeHandle: string, relatedEntries: Array<
    | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
   | null> };

type Blocks_SiteSettings_Entry_Fragment = { __typename: 'siteSettings_Entry', id: string | null, typeHandle: string };

type Blocks_TextBlock_Entry_Fragment = { __typename: 'textBlock_Entry', heading: string | null, body: string | null, id: string | null, typeHandle: string };

type Blocks_Topic_Entry_Fragment = { __typename: 'topic_Entry', id: string | null, typeHandle: string };

type Blocks_VideoBlock_Entry_Fragment = { __typename: 'videoBlock_Entry', caption: string | null, id: string | null, typeHandle: string, videoUrl: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
      | { __typename: 'artist_Entry', status: string | null, title: string | null }
      | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'event_Entry', status: string | null, title: string | null }
      | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
      | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'home_Entry', status: string | null, title: string | null }
      | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
      | { __typename: 'page_Entry', status: string | null, title: string | null }
      | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
      | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
      | { __typename: 'topic_Entry', status: string | null, title: string | null }
      | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
     | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null };

export type BlocksFragment =
  | Blocks_Artist_Entry_Fragment
  | Blocks_CtaBlock_Entry_Fragment
  | Blocks_Event_Entry_Fragment
  | Blocks_Exhibition_Entry_Fragment
  | Blocks_GalleryBlock_Entry_Fragment
  | Blocks_Home_Entry_Fragment
  | Blocks_HoursBlock_Entry_Fragment
  | Blocks_ImageBlock_Entry_Fragment
  | Blocks_MapBlock_Entry_Fragment
  | Blocks_NewsArticle_Entry_Fragment
  | Blocks_Page_Entry_Fragment
  | Blocks_QuoteBlock_Entry_Fragment
  | Blocks_RelatedBlock_Entry_Fragment
  | Blocks_SiteSettings_Entry_Fragment
  | Blocks_TextBlock_Entry_Fragment
  | Blocks_Topic_Entry_Fragment
  | Blocks_VideoBlock_Entry_Fragment
;

export type PageQueryVariables = Exact<{
  uri?: Array<string | null | undefined> | string | null | undefined;
}>;


export type PageQuery = { __typename: 'Query', settings:
    | { __typename: 'artist_Entry', language: string | null }
    | { __typename: 'ctaBlock_Entry', language: string | null }
    | { __typename: 'event_Entry', language: string | null }
    | { __typename: 'exhibition_Entry', language: string | null }
    | { __typename: 'galleryBlock_Entry', language: string | null }
    | { __typename: 'home_Entry', language: string | null }
    | { __typename: 'hoursBlock_Entry', language: string | null }
    | { __typename: 'imageBlock_Entry', language: string | null }
    | { __typename: 'mapBlock_Entry', language: string | null }
    | { __typename: 'newsArticle_Entry', language: string | null }
    | { __typename: 'page_Entry', language: string | null }
    | { __typename: 'quoteBlock_Entry', language: string | null }
    | { __typename: 'relatedBlock_Entry', language: string | null }
    | { __typename: 'siteSettings_Entry', summary: string | null, locationName: string | null, contactEmail: string | null, admission: string | null, language: string | null, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null, socialLinks: Array<{ __typename: 'socialLinks_TableRow', network: string | null, url: string | null } | null> | null, navigation: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
       | null> }
    | { __typename: 'textBlock_Entry', language: string | null }
    | { __typename: 'topic_Entry', language: string | null }
    | { __typename: 'videoBlock_Entry', language: string | null }
   | null, entry:
    | { __typename: 'artist_Entry', nationality: string | null, body: string | null, summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'event_Entry', locationName: string | null, summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
          | { __typename: 'artist_Entry', status: string | null, title: string | null }
          | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'event_Entry', status: string | null, title: string | null }
          | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
          | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'home_Entry', status: string | null, title: string | null }
          | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
          | { __typename: 'page_Entry', status: string | null, title: string | null }
          | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
          | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
          | { __typename: 'topic_Entry', status: string | null, title: string | null }
          | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
         | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null, exhibition: Array<
        | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
       | null>, topics: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
       | null>, pageBuilder: Array<
        | { __typename: 'ctaBlock_Entry', heading: string | null, summary: string | null, id: string | null, typeHandle: string, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
        | { __typename: 'galleryBlock_Entry', heading: string | null, id: string | null, typeHandle: string, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'hoursBlock_Entry', heading: string | null, id: string | null, typeHandle: string, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null }
        | { __typename: 'imageBlock_Entry', caption: string | null, id: string | null, typeHandle: string, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'mapBlock_Entry', locationName: string | null, latitude: number | null, longitude: number | null, id: string | null, typeHandle: string }
        | { __typename: 'quoteBlock_Entry', quote: string | null, attribution: string | null, id: string | null, typeHandle: string }
        | { __typename: 'relatedBlock_Entry', heading: string | null, id: string | null, typeHandle: string, relatedEntries: Array<
            | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
           | null> }
        | { __typename: 'textBlock_Entry', heading: string | null, body: string | null, id: string | null, typeHandle: string }
        | { __typename: 'videoBlock_Entry', caption: string | null, id: string | null, typeHandle: string, videoUrl: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
       | null>, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'exhibition_Entry', endDate: string | null, summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, artists: Array<
        | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
       | null>, topics: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
       | null>, pageBuilder: Array<
        | { __typename: 'ctaBlock_Entry', heading: string | null, summary: string | null, id: string | null, typeHandle: string, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
        | { __typename: 'galleryBlock_Entry', heading: string | null, id: string | null, typeHandle: string, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'hoursBlock_Entry', heading: string | null, id: string | null, typeHandle: string, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null }
        | { __typename: 'imageBlock_Entry', caption: string | null, id: string | null, typeHandle: string, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'mapBlock_Entry', locationName: string | null, latitude: number | null, longitude: number | null, id: string | null, typeHandle: string }
        | { __typename: 'quoteBlock_Entry', quote: string | null, attribution: string | null, id: string | null, typeHandle: string }
        | { __typename: 'relatedBlock_Entry', heading: string | null, id: string | null, typeHandle: string, relatedEntries: Array<
            | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
           | null> }
        | { __typename: 'textBlock_Entry', heading: string | null, body: string | null, id: string | null, typeHandle: string }
        | { __typename: 'videoBlock_Entry', caption: string | null, id: string | null, typeHandle: string, videoUrl: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
       | null>, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'home_Entry', heading: string | null, eyebrow: string | null, tagline: string | null, intro: string | null, summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, visitImage: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, featuredEntries: Array<
        | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
       | null>, pageBuilder: Array<
        | { __typename: 'ctaBlock_Entry', heading: string | null, summary: string | null, id: string | null, typeHandle: string, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
        | { __typename: 'galleryBlock_Entry', heading: string | null, id: string | null, typeHandle: string, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'hoursBlock_Entry', heading: string | null, id: string | null, typeHandle: string, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null }
        | { __typename: 'imageBlock_Entry', caption: string | null, id: string | null, typeHandle: string, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'mapBlock_Entry', locationName: string | null, latitude: number | null, longitude: number | null, id: string | null, typeHandle: string }
        | { __typename: 'quoteBlock_Entry', quote: string | null, attribution: string | null, id: string | null, typeHandle: string }
        | { __typename: 'relatedBlock_Entry', heading: string | null, id: string | null, typeHandle: string, relatedEntries: Array<
            | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
           | null> }
        | { __typename: 'textBlock_Entry', heading: string | null, body: string | null, id: string | null, typeHandle: string }
        | { __typename: 'videoBlock_Entry', caption: string | null, id: string | null, typeHandle: string, videoUrl: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
       | null>, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'newsArticle_Entry', body: string | null, summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, topics: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
       | null>, relatedEntries: Array<
        | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
       | null>, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, socialUrl: string | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, pageBuilder: Array<
        | { __typename: 'ctaBlock_Entry', heading: string | null, summary: string | null, id: string | null, typeHandle: string, linkField: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
        | { __typename: 'galleryBlock_Entry', heading: string | null, id: string | null, typeHandle: string, images: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'hoursBlock_Entry', heading: string | null, id: string | null, typeHandle: string, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null }
        | { __typename: 'imageBlock_Entry', caption: string | null, id: string | null, typeHandle: string, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null> }
        | { __typename: 'mapBlock_Entry', locationName: string | null, latitude: number | null, longitude: number | null, id: string | null, typeHandle: string }
        | { __typename: 'quoteBlock_Entry', quote: string | null, attribution: string | null, id: string | null, typeHandle: string }
        | { __typename: 'relatedBlock_Entry', heading: string | null, id: string | null, typeHandle: string, relatedEntries: Array<
            | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
            | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
           | null> }
        | { __typename: 'textBlock_Entry', heading: string | null, body: string | null, id: string | null, typeHandle: string }
        | { __typename: 'videoBlock_Entry', caption: string | null, id: string | null, typeHandle: string, videoUrl: { __typename: 'LinkData', url: string | null, label: string | null, type: string | null, entry:
              | { __typename: 'artist_Entry', status: string | null, title: string | null }
              | { __typename: 'ctaBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'event_Entry', status: string | null, title: string | null }
              | { __typename: 'exhibition_Entry', status: string | null, title: string | null }
              | { __typename: 'galleryBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'home_Entry', status: string | null, title: string | null }
              | { __typename: 'hoursBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'imageBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'mapBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'newsArticle_Entry', status: string | null, title: string | null }
              | { __typename: 'page_Entry', status: string | null, title: string | null }
              | { __typename: 'quoteBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'relatedBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'siteSettings_Entry', status: string | null, title: string | null }
              | { __typename: 'textBlock_Entry', status: string | null, title: string | null }
              | { __typename: 'topic_Entry', status: string | null, title: string | null }
              | { __typename: 'videoBlock_Entry', status: string | null, title: string | null }
             | null, asset: { __typename: 'images_Asset', status: string | null, title: string | null } | null } | null }
       | null>, children: Array<
        | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
        | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
      >, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, ancestors: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
      >, section: { __typename: 'Section', name: string } | null }
   | null };

export type SettingsQueryVariables = Exact<{ [key: string]: never; }>;


export type SettingsQuery = { __typename: 'Query', entry:
    | { __typename: 'artist_Entry', language: string | null }
    | { __typename: 'ctaBlock_Entry', language: string | null }
    | { __typename: 'event_Entry', language: string | null }
    | { __typename: 'exhibition_Entry', language: string | null }
    | { __typename: 'galleryBlock_Entry', language: string | null }
    | { __typename: 'home_Entry', language: string | null }
    | { __typename: 'hoursBlock_Entry', language: string | null }
    | { __typename: 'imageBlock_Entry', language: string | null }
    | { __typename: 'mapBlock_Entry', language: string | null }
    | { __typename: 'newsArticle_Entry', language: string | null }
    | { __typename: 'page_Entry', language: string | null }
    | { __typename: 'quoteBlock_Entry', language: string | null }
    | { __typename: 'relatedBlock_Entry', language: string | null }
    | { __typename: 'siteSettings_Entry', summary: string | null, locationName: string | null, contactEmail: string | null, admission: string | null, language: string | null, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null, socialLinks: Array<{ __typename: 'socialLinks_TableRow', network: string | null, url: string | null } | null> | null, navigation: Array<
        | { __typename: 'artist_Entry', title: string | null, uri: string | null }
        | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'event_Entry', title: string | null, uri: string | null }
        | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
        | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'home_Entry', title: string | null, uri: string | null }
        | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
        | { __typename: 'page_Entry', title: string | null, uri: string | null }
        | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
        | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
        | { __typename: 'topic_Entry', title: string | null, uri: string | null }
        | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
       | null> }
    | { __typename: 'textBlock_Entry', language: string | null }
    | { __typename: 'topic_Entry', language: string | null }
    | { __typename: 'videoBlock_Entry', language: string | null }
   | null };

type SiteSettings_Artist_Entry_Fragment = { __typename: 'artist_Entry', language: string | null };

type SiteSettings_CtaBlock_Entry_Fragment = { __typename: 'ctaBlock_Entry', language: string | null };

type SiteSettings_Event_Entry_Fragment = { __typename: 'event_Entry', language: string | null };

type SiteSettings_Exhibition_Entry_Fragment = { __typename: 'exhibition_Entry', language: string | null };

type SiteSettings_GalleryBlock_Entry_Fragment = { __typename: 'galleryBlock_Entry', language: string | null };

type SiteSettings_Home_Entry_Fragment = { __typename: 'home_Entry', language: string | null };

type SiteSettings_HoursBlock_Entry_Fragment = { __typename: 'hoursBlock_Entry', language: string | null };

type SiteSettings_ImageBlock_Entry_Fragment = { __typename: 'imageBlock_Entry', language: string | null };

type SiteSettings_MapBlock_Entry_Fragment = { __typename: 'mapBlock_Entry', language: string | null };

type SiteSettings_NewsArticle_Entry_Fragment = { __typename: 'newsArticle_Entry', language: string | null };

type SiteSettings_Page_Entry_Fragment = { __typename: 'page_Entry', language: string | null };

type SiteSettings_QuoteBlock_Entry_Fragment = { __typename: 'quoteBlock_Entry', language: string | null };

type SiteSettings_RelatedBlock_Entry_Fragment = { __typename: 'relatedBlock_Entry', language: string | null };

type SiteSettings_SiteSettings_Entry_Fragment = { __typename: 'siteSettings_Entry', summary: string | null, locationName: string | null, contactEmail: string | null, admission: string | null, language: string | null, openingHours: Array<{ __typename: 'openingHours_TableRow', days: string | null, hours: string | null } | null> | null, socialLinks: Array<{ __typename: 'socialLinks_TableRow', network: string | null, url: string | null } | null> | null, navigation: Array<
    | { __typename: 'artist_Entry', title: string | null, uri: string | null }
    | { __typename: 'ctaBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'event_Entry', title: string | null, uri: string | null }
    | { __typename: 'exhibition_Entry', title: string | null, uri: string | null }
    | { __typename: 'galleryBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'home_Entry', title: string | null, uri: string | null }
    | { __typename: 'hoursBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'imageBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'mapBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'newsArticle_Entry', title: string | null, uri: string | null }
    | { __typename: 'page_Entry', title: string | null, uri: string | null }
    | { __typename: 'quoteBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'relatedBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'siteSettings_Entry', title: string | null, uri: string | null }
    | { __typename: 'textBlock_Entry', title: string | null, uri: string | null }
    | { __typename: 'topic_Entry', title: string | null, uri: string | null }
    | { __typename: 'videoBlock_Entry', title: string | null, uri: string | null }
   | null> };

type SiteSettings_TextBlock_Entry_Fragment = { __typename: 'textBlock_Entry', language: string | null };

type SiteSettings_Topic_Entry_Fragment = { __typename: 'topic_Entry', language: string | null };

type SiteSettings_VideoBlock_Entry_Fragment = { __typename: 'videoBlock_Entry', language: string | null };

export type SiteSettingsFragment =
  | SiteSettings_Artist_Entry_Fragment
  | SiteSettings_CtaBlock_Entry_Fragment
  | SiteSettings_Event_Entry_Fragment
  | SiteSettings_Exhibition_Entry_Fragment
  | SiteSettings_GalleryBlock_Entry_Fragment
  | SiteSettings_Home_Entry_Fragment
  | SiteSettings_HoursBlock_Entry_Fragment
  | SiteSettings_ImageBlock_Entry_Fragment
  | SiteSettings_MapBlock_Entry_Fragment
  | SiteSettings_NewsArticle_Entry_Fragment
  | SiteSettings_Page_Entry_Fragment
  | SiteSettings_QuoteBlock_Entry_Fragment
  | SiteSettings_RelatedBlock_Entry_Fragment
  | SiteSettings_SiteSettings_Entry_Fragment
  | SiteSettings_TextBlock_Entry_Fragment
  | SiteSettings_Topic_Entry_Fragment
  | SiteSettings_VideoBlock_Entry_Fragment
;

export type CollectionQueryVariables = Exact<{
  sections?: Array<string | null | undefined> | string | null | undefined;
  order?: string | null | undefined;
  eventDate?: Array<unknown> | unknown | null | undefined;
  search?: string | null | undefined;
  related?: Array<EntryRelationCriteriaInput | null | undefined> | EntryRelationCriteriaInput | null | undefined;
  limit?: number | null | undefined;
  offset?: number | null | undefined;
}>;


export type CollectionQuery = { __typename: 'Query', entryCount: number, entries: Array<
    | { __typename: 'artist_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'ctaBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'event_Entry', summary: string | null, eventDate: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'exhibition_Entry', summary: string | null, startDate: string | null, permanent: boolean | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'galleryBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'home_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'hoursBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'imageBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'mapBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'newsArticle_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'page_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, image: Array<{ __typename: 'images_Asset', id: string | null, alt: string | null, placeholderDataUrl: string | null, focalPoint: Array<number | null> | null, width: number | null, height: number | null, src: string | null, small: string | null, medium: string | null, large: string | null } | null>, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'quoteBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'relatedBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'siteSettings_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'textBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'topic_Entry', summary: string | null, id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
    | { __typename: 'videoBlock_Entry', id: string | null, title: string | null, slug: string | null, uri: string | null, url: string | null, postDate: string | null, sectionHandle: string | null, language: string | null, section: { __typename: 'Section', name: string } | null }
   | null> | null };

export type CreditsQueryVariables = Exact<{ [key: string]: never; }>;


export type CreditsQuery = { __typename: 'Query', assets: Array<{ __typename: 'images_Asset', credit: string | null, title: string | null, url: string | null } | null> | null, entries: Array<
    | { __typename: 'artist_Entry' }
    | { __typename: 'ctaBlock_Entry' }
    | { __typename: 'event_Entry' }
    | { __typename: 'exhibition_Entry' }
    | { __typename: 'galleryBlock_Entry' }
    | { __typename: 'home_Entry' }
    | { __typename: 'hoursBlock_Entry' }
    | { __typename: 'imageBlock_Entry' }
    | { __typename: 'mapBlock_Entry' }
    | { __typename: 'newsArticle_Entry' }
    | { __typename: 'page_Entry' }
    | { __typename: 'quoteBlock_Entry' }
    | { __typename: 'relatedBlock_Entry' }
    | { __typename: 'siteSettings_Entry' }
    | { __typename: 'textBlock_Entry' }
    | { __typename: 'topic_Entry' }
    | { __typename: 'videoBlock_Entry', caption: string | null }
   | null> | null };

export const ImageFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Image"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssetInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"alt"}},{"kind":"Field","name":{"kind":"Name","value":"placeholderDataUrl"}},{"kind":"Field","name":{"kind":"Name","value":"focalPoint"}},{"kind":"Field","alias":{"kind":"Name","value":"src"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"small"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"480"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"medium"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"720"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"large"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1600"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]} as unknown as DocumentNode<ImageFragment, unknown>;
export const LinkFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Link"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"LinkData"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"entry"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"asset"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode<LinkFragment, unknown>;
export const CardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Card"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"postDate"}},{"kind":"Field","name":{"kind":"Name","value":"sectionHandle"}},{"kind":"Field","name":{"kind":"Name","value":"section"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"topic_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"permanent"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eventDate"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Image"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssetInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"alt"}},{"kind":"Field","name":{"kind":"Name","value":"placeholderDataUrl"}},{"kind":"Field","name":{"kind":"Name","value":"focalPoint"}},{"kind":"Field","alias":{"kind":"Name","value":"src"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"small"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"480"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"medium"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"720"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"large"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1600"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]} as unknown as DocumentNode<CardFragment, unknown>;
export const BlocksFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Blocks"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"typeHandle"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"textBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"imageBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"galleryBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"quoteBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quote"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ctaBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"linkField"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Link"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"videoBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"videoUrl"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Link"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"mapBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"hoursBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"openingHours"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"days"}},{"kind":"Field","name":{"kind":"Name","value":"hours"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"relatedBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"relatedEntries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Image"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssetInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"alt"}},{"kind":"Field","name":{"kind":"Name","value":"placeholderDataUrl"}},{"kind":"Field","name":{"kind":"Name","value":"focalPoint"}},{"kind":"Field","alias":{"kind":"Name","value":"src"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"small"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"480"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"medium"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"720"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"large"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1600"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Link"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"LinkData"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"entry"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"asset"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Card"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"postDate"}},{"kind":"Field","name":{"kind":"Name","value":"sectionHandle"}},{"kind":"Field","name":{"kind":"Name","value":"section"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"topic_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"permanent"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eventDate"}}]}}]}}]} as unknown as DocumentNode<BlocksFragment, unknown>;
export const SiteSettingsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SiteSettings"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"siteSettings_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"openingHours"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"days"}},{"kind":"Field","name":{"kind":"Name","value":"hours"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contactEmail"}},{"kind":"Field","name":{"kind":"Name","value":"socialLinks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"network"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"admission"}},{"kind":"Field","name":{"kind":"Name","value":"navigation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}}]}}]}}]} as unknown as DocumentNode<SiteSettingsFragment, unknown>;
export const PageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Page"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uri"}},"type":{"kind":"ListType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"settings"},"name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"section"},"value":{"kind":"StringValue","value":"siteSettings","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SiteSettings"}}]}},{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"site"},"value":{"kind":"StringValue","value":"default","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"section"},"value":{"kind":"ListValue","values":[{"kind":"StringValue","value":"home","block":false},{"kind":"StringValue","value":"exhibitions","block":false},{"kind":"StringValue","value":"events","block":false},{"kind":"StringValue","value":"news","block":false},{"kind":"StringValue","value":"artists","block":false},{"kind":"StringValue","value":"pages","block":false},{"kind":"StringValue","value":"topics","block":false}]}},{"kind":"Argument","name":{"kind":"Name","value":"uri"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uri"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}},{"kind":"Field","name":{"kind":"Name","value":"ancestors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"socialUrl"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1200"}},{"kind":"Argument","name":{"kind":"Name","value":"height"},"value":{"kind":"IntValue","value":"630"}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"StringValue","value":"crop","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"jpg","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"tagline"}},{"kind":"Field","name":{"kind":"Name","value":"intro"}},{"kind":"Field","name":{"kind":"Name","value":"visitImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredEntries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageBuilder"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Blocks"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endDate"}},{"kind":"Field","name":{"kind":"Name","value":"artists"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}},{"kind":"Field","name":{"kind":"Name","value":"topics"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageBuilder"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Blocks"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"linkField"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Link"}}]}},{"kind":"Field","name":{"kind":"Name","value":"exhibition"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}},{"kind":"Field","name":{"kind":"Name","value":"topics"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageBuilder"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Blocks"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"topics"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relatedEntries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nationality"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pageBuilder"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Blocks"}}]}},{"kind":"Field","name":{"kind":"Name","value":"children"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Image"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssetInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"alt"}},{"kind":"Field","name":{"kind":"Name","value":"placeholderDataUrl"}},{"kind":"Field","name":{"kind":"Name","value":"focalPoint"}},{"kind":"Field","alias":{"kind":"Name","value":"src"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"small"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"480"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"medium"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"720"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"large"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1600"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Link"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"LinkData"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"entry"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"asset"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Card"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"postDate"}},{"kind":"Field","name":{"kind":"Name","value":"sectionHandle"}},{"kind":"Field","name":{"kind":"Name","value":"section"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"topic_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"permanent"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eventDate"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SiteSettings"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"siteSettings_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"openingHours"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"days"}},{"kind":"Field","name":{"kind":"Name","value":"hours"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contactEmail"}},{"kind":"Field","name":{"kind":"Name","value":"socialLinks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"network"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"admission"}},{"kind":"Field","name":{"kind":"Name","value":"navigation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Blocks"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"typeHandle"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"textBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"imageBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"galleryBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"quoteBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quote"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ctaBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"linkField"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Link"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"videoBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"videoUrl"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Link"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"mapBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"latitude"}},{"kind":"Field","name":{"kind":"Name","value":"longitude"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"hoursBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"openingHours"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"days"}},{"kind":"Field","name":{"kind":"Name","value":"hours"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"relatedBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heading"}},{"kind":"Field","name":{"kind":"Name","value":"relatedEntries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}}]}}]}}]} as unknown as DocumentNode<PageQuery, PageQueryVariables>;
export const SettingsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Settings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"section"},"value":{"kind":"StringValue","value":"siteSettings","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SiteSettings"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SiteSettings"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"siteSettings_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"locationName"}},{"kind":"Field","name":{"kind":"Name","value":"openingHours"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"days"}},{"kind":"Field","name":{"kind":"Name","value":"hours"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contactEmail"}},{"kind":"Field","name":{"kind":"Name","value":"socialLinks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"network"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"admission"}},{"kind":"Field","name":{"kind":"Name","value":"navigation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}}]}}]}}]}}]} as unknown as DocumentNode<SettingsQuery, SettingsQueryVariables>;
export const CollectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Collection"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sections"}},"type":{"kind":"ListType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"order"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"eventDate"}},"type":{"kind":"ListType","type":{"kind":"NamedType","name":{"kind":"Name","value":"QueryArgument"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"search"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"related"}},"type":{"kind":"ListType","type":{"kind":"NamedType","name":{"kind":"Name","value":"EntryRelationCriteriaInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"section"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sections"}}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"Variable","name":{"kind":"Name","value":"order"}}},{"kind":"Argument","name":{"kind":"Name","value":"eventDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"eventDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"search"},"value":{"kind":"Variable","name":{"kind":"Name","value":"search"}}},{"kind":"Argument","name":{"kind":"Name","value":"relatedToEntries"},"value":{"kind":"Variable","name":{"kind":"Name","value":"related"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Card"}}]}},{"kind":"Field","name":{"kind":"Name","value":"entryCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"section"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sections"}}},{"kind":"Argument","name":{"kind":"Name","value":"eventDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"eventDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"search"},"value":{"kind":"Variable","name":{"kind":"Name","value":"search"}}},{"kind":"Argument","name":{"kind":"Name","value":"relatedToEntries"},"value":{"kind":"Variable","name":{"kind":"Name","value":"related"}}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Image"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AssetInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"alt"}},{"kind":"Field","name":{"kind":"Name","value":"placeholderDataUrl"}},{"kind":"Field","name":{"kind":"Name","value":"focalPoint"}},{"kind":"Field","alias":{"kind":"Name","value":"src"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"small"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"480"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"medium"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"720"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","alias":{"kind":"Name","value":"large"},"name":{"kind":"Name","value":"url"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"1600"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]},{"kind":"Field","name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"width"},"value":{"kind":"IntValue","value":"960"}},{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"webp","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"quality"},"value":{"kind":"IntValue","value":"80"}}]}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Card"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"EntryInterface"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"uri"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"postDate"}},{"kind":"Field","name":{"kind":"Name","value":"sectionHandle"}},{"kind":"Field","name":{"kind":"Name","value":"section"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"language"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"home_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"newsArticle_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"artist_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"page_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"image"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Image"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"topic_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summary"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"exhibition_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startDate"}},{"kind":"Field","name":{"kind":"Name","value":"permanent"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"event_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eventDate"}}]}}]}}]} as unknown as DocumentNode<CollectionQuery, CollectionQueryVariables>;
export const CreditsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Credits"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"assets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"volume"},"value":{"kind":"StringValue","value":"images","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"NullValue"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"images_Asset"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"credit"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"type"},"value":{"kind":"StringValue","value":"videoBlock","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"NullValue"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"videoBlock_Entry"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}}]}}]}}]}}]} as unknown as DocumentNode<CreditsQuery, CreditsQueryVariables>;