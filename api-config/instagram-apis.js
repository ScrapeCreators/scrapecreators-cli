import {
  AI_TRANSCRIPTION_PRICING,
  AI_TRANSCRIPTION_RUNTIME,
  AI_TRANSCRIPTION_CREDITS,
  AI_DURATION_FIELDS,
  ALLOW_LONG_TRANSCRIPTION_PARAM,
} from "./ai-transcription-docs.js";
import {
  instagramProfileStateDocs,
  instagramPostsStateDocs,
  instagramProfileStateExamples,
  instagramPostsStateExamples,
  instagramProfileStateEntries,
  instagramPostsStateEntries,
} from "./instagram-resource-state-docs.js";

const regionDescription =
  "Two-letter country code (ASCII letters, case-insensitive), for example TH. When set, lookup attempts target only that country; Instagram may still not return the requested content. Omit it to keep the usual behavior.";

const instagramRegionParam = {
  name: "region",
  type: "string",
  required: false,
  description: "Two-letter country code for the lookup location, e.g. TH.",
  fullDescription: regionDescription,
  placeholder: "TH",
};

const paginatedInstagramRegionParam = {
  ...instagramRegionParam,
  fullDescription: `${regionDescription} Keep the same region on subsequent pages.`,
};

export const instagramBaseApis = {
  id: "instagram",
  name: "Instagram",
  description: "Gets Instagram profiles, posts, and reels",
  endpoints: [
    {
      name: "Profile",
      method: "GET",
      description:
        "Get public profile details, recent posts, and related accounts. Private profiles return public details only. Pinned-post metadata is not reliably available; returned order does not identify pins.",
      fullDescription:
        "After recent Instagram changes, fetching creator metadata and posts requires several requests to Instagram, so this endpoint can be slower. If you only need profile details without posts, use [Basic Profile](https://docs.scrapecreators.com/v1/instagram/basic-profile) with the numeric userId for a usually faster lookup. Retrieves comprehensive public Instagram profile information including biography, bio links, follower and following counts, verification status, and profile picture URLs. Private profiles also return all available public profile metadata through the same existing data.user mapper: ID, username, full name, biography and bio links/entities, website/linkshim, standard/HD profile photos, verification, business/professional/category information, public contact fields when Instagram returns them, and counts, without exposing private posts. The response and unchanged status, success, error, message, and billing rules are described below. Also returns recent timeline posts with engagement metrics such as likes, comments, and video view counts, plus a list of related profiles. Useful for account overview, audience analysis, or discovering similar creators. Instagram does not expose reliable pinned-post metadata through this public source, so do not infer pins from returned order. On this profile endpoint, video_play_count is mapped from Instagram's play_count, and video_view_count is mapped from Instagram's ig_play_count. These are two native play counters; video_view_count is not a separately fetched view total. The counters can match or differ. Use video_play_count as the main play metric. Each counter can be null when Instagram does not supply it; 0 is a valid count. Use /v1/instagram/post with an individual post or reel URL for a deeper play-count lookup. data.user.edge_owner_to_timeline_media.count is the account's total post count, not the size of this page. It can be null when unavailable. An explicit rendered age gate (for example, You must be 21 years old or over to see this profile. Log in to continue.) returns HTTP 403, success=true, age_restricted=true, error=forbidden, errorStatus=403, and message=Profile is age restricted, without charging credits. This means Instagram identified an existing profile but requires an age-verified login to view it; we do not bypass the gate. It applies to GET, trimmed GET, and POST handle requests. The age_restricted field is omitted when age gating has not been explicitly confirmed; its absence is not proof that the account has no age limit. For GET handle requests, Profile is private means Instagram returned is_private=true. Account doesn't exist means the handle lookup returned no matching account, not confirmed deletion. The historical Profile is restricted placeholder was used for reported content with no public timeline items. Its handler compatibility branch remains, but the current metadata-first pipeline no longer infers restriction from an empty timeline alone; it retains matching metadata as a partial HTTP 200. These placeholders return HTTP 200, success=true, error=not_found, errorStatus=404, and userId=null, and cost one credit. An explicitly rendered generic audience restriction returns HTTP 404 with Profile is restricted and zero credits charged; it does not confirm an age limit. Profile is unavailable on Instagram also returns an uncharged HTTP 404 and does not identify privacy, deletion, or age gating. HTTP 500 with Shoot, IG is blocking us. Try again and it should work. is an uncharged upstream failure, not a confirmed account restriction. Do not label generic login prompts or unavailable responses as age-restricted." + "\n\n" + instagramProfileStateDocs,
      path: "/v1/instagram/profile",
      responseStates: instagramProfileStateEntries,
      privateResponse: instagramProfileStateExamples.privatePlaceholder,
      errorResponseExamples: {
        404: instagramProfileStateExamples.audienceRestricted,
        403: {
          success: true,
          credits_remaining: 100,
          credits_charged: 0,
          handle: "budlight",
          userId: null,
          age_restricted: true,
          error: "forbidden",
          errorStatus: 403,
          message: "Profile is age restricted",
        },
      },
      responseFields: [
        {
          "path": "data.user.edge_followed_by.count",
          "description": "Followers count"
        },
        {
          "path": "data.user.edge_follow.count",
          "description": "Following count"
        },
        {
          "path": "data.user.edge_related_profiles",
          "description": "Related profiles. This does not show up for every account. It depends on what public data Instagram chooses to return, so we are at their mercy here."
        },
        {
          "path": "data.user.edge_owner_to_timeline_media.edges[0].node.video_play_count",
          "description": "Video play count, mapped from Instagram's play_count. Use this as the main play metric. May be null when unavailable; 0 is a valid count."
        }
      ],
      sampleResponse: {
        success: true,
        data: {
          user: {
            ai_agent_type: null,
            biography: "Scraping the web",
            bio_links: [
              {
                title: "Social Media APIs",
                lynx_url:
                  "https://l.instagram.com/?u=https%3A%2F%2Fscrapecreators.com%2F&e=AT32oytzGxbTPpiHKaOPg3a8nbqySwACFQBVT0tShRMXoo7PirvOqfORNEZntjWlzshBsugLij6QzvWi-lCCezNsWqPZ5Hqn",
                url: "https://scrapecreators.com",
                link_type: "external",
              },
              {
                title: "My web scraping course!",
                lynx_url:
                  "https://l.instagram.com/?u=https%3A%2F%2Fadrianhorning.gumroad.com%2Fl%2Fthe-ultimate-web-scraping-course&e=AT0uTJJ07i9_2izRTv3b5eJZmvs4X2lOY0oAnYQ0LoEDxqxoRTIuiq9-aqf4iLjR3fDY7BAR10BBZTUsMKVvfAOxkeaobgyN",
                url: "https://adrianhorning.gumroad.com/l/the-ultimate-web-scraping-course",
                link_type: "external",
              },
            ],
            fb_profile_biolink: null,
            biography_with_entities: {
              raw_text: "Scraping the web",
              entities: [],
            },
            blocked_by_viewer: false,
            restricted_by_viewer: null,
            country_block: false,
            eimu_id: "114948679895803",
            external_url: "https://scrapecreators.com/",
            external_url_linkshimmed:
              "https://l.instagram.com/?u=https%3A%2F%2Fscrapecreators.com%2F&e=AT2QOyCnbcuRIU7Z3_mHRtDkxiraSpS0fZqZKz2lP2lftK23jiEso9nNpoROavW_OaKmTb-9giBBrQ3hKFIgQGwmsmq--jB9",
            edge_followed_by: {
              count: 25116,
            },
            fbid: "17841402777077586",
            followed_by_viewer: false,
            edge_follow: {
              count: 101,
            },
            follows_viewer: false,
            full_name: "Adrian Horning",
            group_metadata: null,
            has_ar_effects: false,
            has_clips: true,
            has_guides: false,
            has_channel: false,
            has_blocked_viewer: false,
            highlight_reel_count: 0,
            has_onboarded_to_text_post_app: true,
            has_requested_viewer: false,
            hide_like_and_view_counts: false,
            id: "2700692569",
            is_business_account: true,
            is_professional_account: true,
            is_supervision_enabled: false,
            is_guardian_of_viewer: false,
            is_supervised_by_viewer: false,
            is_supervised_user: false,
            is_embeds_disabled: false,
            is_joined_recently: false,
            guardian_id: null,
            business_address_json:
              '{"city_name": "Austin, Texas", "city_id": 106224666074625, "latitude": 30.26759, "longitude": -97.74299, "street_address": null, "zip_code": null}',
            business_contact_method: "UNKNOWN",
            business_email: null,
            business_phone_number: null,
            business_category_name: "None",
            overall_category_name: null,
            category_enum: null,
            category_name: "Entrepreneur",
            is_private: false,
            is_verified: true,
            is_verified_by_mv4b: false,
            is_regulated_c18: false,
            edge_mutual_followed_by: {
              count: 0,
              edges: [],
            },
            pinned_channels_list_count: 0,
            profile_pic_url:
              "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_e0_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgFIVNZE&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYAiPpD6ibLR9blNyb59-KNrQjsyYe3o1UkTyjK_fG92dw&oe=6799C629&_nc_sid=8b3546",
            profile_pic_url_hd:
              "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgFIVNZE&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYB5Q4gPMQ1Qm2hPTXH8rEpUEPkDxd0pRuPA6QdBf37jPQ&oe=6799C629&_nc_sid=8b3546",
            requested_by_viewer: false,
            should_show_category: false,
            should_show_public_contacts: true,
            show_account_transparency_details: true,
            show_text_post_app_badge: false,
            remove_message_entrypoint: false,
            transparency_label: null,
            transparency_product: null,
            username: "adrianhorning",
            connected_fb_page: null,
            pronouns: [],
            edge_felix_video_timeline: {
              count: 0,
              page_info: {
                has_next_page: false,
                end_cursor: null,
              },
              edges: [],
            },
            edge_owner_to_timeline_media: {
              count: 71,
              page_info: {
                has_next_page: true,
                end_cursor:
                  "QVFDdUZKSGhpeXExcGp5SVppc09Pd1lNbDhkSEZfeDhzUlNwaThFTlNZckdmZG40Q2hKSmxuX1FVS3dlbmpqWkVvMTBGUkVvSklVMWktWEx2T1JlRGlFQw==",
              },
              edges: [
                {
                  node: {
                    __typename: "GraphVideo",
                    id: "3540614075954356349",
                    shortcode: "DEiyb48AeB9",
                    dimensions: {
                      height: 1920,
                      width: 1080,
                    },
                    display_url:
                      "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYB7Jx1JWWnRAzhY4FuHx8q2tnLUVKiIBtPtUJUcjtNJkw&oe=6799BC5B&_nc_sid=8b3546",
                    edge_media_to_tagged_user: {
                      edges: [],
                    },
                    fact_check_overall_rating: null,
                    fact_check_information: null,
                    gating_info: null,
                    sharing_friction_info: {
                      should_have_sharing_friction: false,
                      bloks_app_url: null,
                    },
                    media_overlay_info: null,
                    media_preview:
                      "ABgqVIyQDwAemTj/AD0p5iOM5X8x3qO2k8k9WK+mTx3GOQevXnkVdScOeMn8Xz+Hz1OgymYGzzjHfkHqcf1op7TGXJXO1RwCT9eck9+ntRQBUcYFPtCCy4Y5BOfp/Ws2e73javA7mhZyi8Hk9Mds8Giw0zZiwRkdCT/OiqUN6oAQ8epH4UVLTC5jU8dKZThWhIoNFNooEf/Z",
                    owner: {
                      id: "2700692569",
                      username: "adrianhorning",
                    },
                    is_video: true,
                    has_upcoming_event: false,
                    accessibility_caption: null,
                    has_audio: true,
                    tracking_token:
                      "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiZmNhNTNlMGUwNDdhNGM1ZjkzZDUyMDY3NmI2MzY2YjUzNTQwNjE0MDc1OTU0MzU2MzQ5In0sInNpZ25hdHVyZSI6IiJ9",
                    video_url:
                      "https://scontent-iad3-1.cdninstagram.com/o1/v/t16/f2/m86/AQNnK3RhLzpoAq5frHQ4tr0ukvsmz9S1vMh3hrsKqknkqn_5rSMJJ-G4d3m5qQeXaiijzhoXcTJOsWeicR9U11hqAe2aiGLrVgnsq7w.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=1270788217346509_2913271887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNTQzRTMyRUZFQTAwNDU0NUNFNTkwNThEQzJDM0U4NF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dGWTFCaHowdGl1RTIyd0ZBQWVEemNJUFpBQlVicV9FQUFBRhUCAsgBACgAGAAbABUAACaagsiP%2BMePQBUCKAJDMywXQFMt41P3ztkYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYB4gZagLKrlCAo6WLS3oiRVr_p1fsq008W2I7GZ80uL-g&oe=6795C6C3&_nc_sid=8b3546",
                    video_view_count: 1318,
                    edge_media_to_caption: {
                      edges: [],
                    },
                    edge_media_to_comment: {
                      count: 12,
                    },
                    comments_disabled: false,
                    taken_at_timestamp: 1736294201,
                    edge_liked_by: {
                      count: 126,
                    },
                    edge_media_preview_like: {
                      count: 126,
                    },
                    location: null,
                    nft_asset_info: null,
                    thumbnail_src:
                      "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e35_s640x640_sh0.08_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYDJ48OhYyfP3khEvTSJi109b0RuewgHJS4Oo3BPxdWlgA&oe=6799BC5B&_nc_sid=8b3546",
                    thumbnail_resources: [
                      {
                        src: "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e15_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYAmEArV6dtea6W4qgKqo_R_YwsnASoiDvNamqdwPEg79w&oe=6799BC5B&_nc_sid=8b3546",
                        config_width: 150,
                        config_height: 150,
                      },
                      {
                        src: "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e15_s240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYAL85mb-OoBTcFiGndON3_gKESjh028PJ-jUxnzY_2IrQ&oe=6799BC5B&_nc_sid=8b3546",
                        config_width: 240,
                        config_height: 240,
                      },
                      {
                        src: "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e15_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYC_ZgYwvcJ6xwGKMuB3dXGOVLD8avzR5zcmXn5o7Azw9g&oe=6799BC5B&_nc_sid=8b3546",
                        config_width: 320,
                        config_height: 320,
                      },
                      {
                        src: "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e15_s480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYDh7TJiCa0QZdvSSYiI4u9D_BmydXH1GMG2qnJEfSG21Q&oe=6799BC5B&_nc_sid=8b3546",
                        config_width: 480,
                        config_height: 480,
                      },
                      {
                        src: "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e35_s640x640_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHoonkr&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYDJ48OhYyfP3khEvTSJi109b0RuewgHJS4Oo3BPxdWlgA&oe=6799BC5B&_nc_sid=8b3546",
                        config_width: 640,
                        config_height: 640,
                      },
                    ],
                    felix_profile_grid_crop: null,
                    coauthor_producers: [],
                    viewer_can_reshare: true,
                    like_and_view_counts_disabled: false,
                    product_type: "clips",
                    clips_music_attribution_info: {
                      artist_name: "adrianhorning",
                      song_name: "Original audio",
                      uses_original_audio: true,
                      should_mute_audio: false,
                      should_mute_audio_reason: "",
                      audio_id: "577003721993612",
                    },
                  },
                },
              ],
            },
            edge_saved_media: {
              count: 0,
              page_info: {
                has_next_page: false,
                end_cursor: null,
              },
              edges: [],
            },
            edge_media_collections: {
              count: 0,
              page_info: {
                has_next_page: false,
                end_cursor: null,
              },
              edges: [],
            },
            edge_related_profiles: {
              edges: [
                {
                  node: {
                    id: "66873381803",
                    full_name: "ally",
                    is_private: false,
                    is_verified: false,
                    profile_pic_url:
                      "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/465249338_1115706923297633_2956285260068952346_n.jpg?stp=dst-jpg_e0_s150x150_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=105&_nc_ohc=VDjmLlINuRcQ7kNvgGN3eSS&_nc_gid=fca53e0e047a4c5f93d520676b6366b5&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AYBboj0XGYiNsfaQBDRV0gzqn3m8L8PdwFh18sjOW4XOFg&oe=6799E5F1&_nc_sid=8b3546",
                    username: "itsallykrinsky",
                  },
                },
              ],
            },
          },
        },
        status: "ok",
      },
      trimmedResponse: {
        success: true,
        data: {
          user: {
            biography:
              "Building scrapecreators.com | The easiest way to get public social media data at scale",
            bio_links: [
              {
                title: "Scrape Creators",
                lynx_url:
                  "https://l.instagram.com/?u=https%3A%2F%2Fx.com%2Fadrian_horning_&e=AT0KAd0qSCzNTxgxhgbcBgpBfjdbmbmY2tBez0k8r-ykg_husVDislRpwV7hphrBf5oKxgE2JMWF43ZAkx4abc9zz8HfISec",
                url: "https://x.com/adrian_horning_",
                link_type: "external",
              },
            ],
            biography_with_entities: {
              raw_text:
                "Building scrapecreators.com | The easiest way to get public social media data at scale",
              entities: [],
            },
            external_url: "https://x.com/adrian_horning_",
            edge_followed_by: {
              count: 24555,
            },
            fbid: "17841402777077586",
            edge_follow: {
              count: 110,
            },
            full_name: "Adrian Horning",
            id: "2700692569",
            is_business_account: true,
            is_professional_account: true,
            business_address_json: {
              city_name: "Austin, Texas",
              city_id: 106224666074625,
              latitude: 30.26759,
              longitude: -97.74299,
              street_address: null,
              zip_code: null,
            },
            category_name: "Entrepreneur",
            is_private: false,
            is_verified: false,
            profile_pic_url:
              "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=RhIwCIipKVUQ7kNvwFpvyAL&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfPuXR8boR4S5dkEzAKuAxTDy2CiDHtblOt2xdmEYwUqdw&oe=685A08E9&_nc_sid=8b3546",
            profile_pic_url_hd:
              "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=RhIwCIipKVUQ7kNvwFpvyAL&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfONiKUtNB0AmfUKY78zqJc2wM8GVdfgKdx2t0-0HqIx_A&oe=685A08E9&_nc_sid=8b3546",
            username: "adrianhorning",
            edge_felix_video_timeline: {
              count: 0,
              page_info: {
                has_next_page: false,
                end_cursor: null,
              },
              edges: [],
            },
            edge_owner_to_timeline_media: {
              count: 90,
              page_info: {
                has_next_page: true,
                end_cursor:
                  "QVFCY2E4Q1ZqQVBHdnBsUGMtVWlZZ2I3Qm9uOFdSSlZLS0NvdWVuQ05TQzR5T1hkSDM4cXVjTThsM1lQcXhsaWVyM2hQX0VoUzVYaHN3MmdRdmJGU0hENw==",
              },
              edges: [
                {
                  node: {
                    __typename: "GraphVideo",
                    id: "3622533050035914969",
                    shortcode: "DJF0p2ygMjZ",
                    dimensions: {
                      height: 1136,
                      width: 640,
                    },
                    display_url:
                      "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfN3JWSxHXGRcVbzi4bEP0e42CF-gmZRTwPGLuprdlJGuQ&oe=685A1889&_nc_sid=8b3546",
                    edge_media_to_tagged_user: {
                      edges: [],
                    },
                    fact_check_overall_rating: null,
                    fact_check_information: null,
                    gating_info: null,
                    sharing_friction_info: {
                      should_have_sharing_friction: false,
                      bloks_app_url: null,
                    },
                    media_overlay_info: null,
                    media_preview:
                      "ABgqg3Uu4VPbGMZz94np6emPlbr3q+EBGQB+Y/H/AJZ1I7GK8bSHlsL6Dr+JorQuDGw+U/MDjp29+B/kmigCOaBUAJGM+/rUcOxuMnK56nj8PX8K0LrEsZUDOR+XfP4VjwI8hCngZ5/wHpmk0VFlqWMrGzr1AyKK0pY8oyj0IopkkoI/SoBGkblh1HI/z61Gh+X8KWTqfwqhCtJgg/gfzoqo3Q/570UAf//Z",
                    owner: {
                      id: "2700692569",
                      username: "adrianhorning",
                    },
                    is_video: true,
                    has_upcoming_event: false,
                    accessibility_caption: null,
                    dash_info: {
                      is_dash_eligible: true,
                      video_dash_manifest:
                        '<?xml version="1.0" encoding="UTF-8"?>\n<MPD xmlns="urn:mpeg:dash:schema:mpd:2011" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="urn:mpeg:dash:schema:mpd:2011 DASH-MPD.xsd" profiles="urn:mpeg:dash:profile:isoff-on-demand:2011" minBufferTime="PT2S" type="static" mediaPresentationDuration="PT38.079273S" FBManifestIdentifier="FgAYEnIyZXZldnA5LXIxZ2VuMnZwORlWuoXrvOS49QGol5CSkNy6ApKsiu6TkaMErp2h1d3e2g6y2szawPXGISIYGGRhc2hfbG5faGVhYWNfdmJyM19hdWRpbyIA"><Period id="0" duration="PT38.079273S"><AdaptationSet id="0" contentType="video" subsegmentAlignment="true" par="9:16" FBUnifiedUploadResolutionMos="360:72.4"><Representation id="9444624588969625vd" bandwidth="93337" codecs="vp09.00.31.08.00.01.01.01.00" mimeType="video/mp4" sar="1:1" FBEncodingTag="dash_r2evevp9-r1gen2vp9_q60" FBContentLength="444144" FBPlaybackResolutionMos="0:100,360:61.6,480:57.4,720:54.8" FBPlaybackResolutionMosConfidenceLevel="high" FBPlaybackResolutionCsvqm="0:100,360:85.4,480:81.8,720:76.1" FBAbrPolicyTags="" width="720" height="1280" frameRate="14947/500" FBDefaultQuality="1" FBQualityClass="hd" FBQualityLabel="480p"><BaseURL>https://scontent-lga3-2.cdninstagram.com/o1/v/t2/f2/m367/AQMCx4WpbdanxcifQp6aX3v2DGfI_Eq6RsU_Z2c5TrAR2tTM-UKGtsQpsziJEKSndBazbOHwwFDtPp6ojDLuN-uC3CEena8AuyQTh2I.mp4?_nc_cat=100&amp;_nc_sid=9ca052&amp;_nc_ht=scontent-lga3-2.cdninstagram.com&amp;_nc_ohc=tdWu2qgzCFkQ7kNvwGISPjP&amp;efg=eyJ2ZW5jb2RlX3RhZyI6ImlnLXhwdmRzLmNsaXBzLmMyLUMzLmRhc2hfcjJldmV2cDktcjFnZW4ydnA5X3E2MCIsInZpZGVvX2lkIjpudWxsLCJvaWxfdXJsZ2VuX2FwcF9pZCI6OTM2NjE5NzQzMzkyNDU5LCJjbGllbnRfbmFtZSI6ImlnIiwieHB2X2Fzc2V0X2lkIjo3MDQzMTg2MzIwNTA1NTgsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjozOCwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&amp;ccb=17-1&amp;_nc_zt=28&amp;oh=00_AfNHBvnXH6I9I4qga7OQo8I8bbX8Xt-beirwEr5cwi225w&amp;oe=685A17C9</BaseURL><SegmentBase indexRange="818-945" timescale="14947" FBMinimumPrefetchRange="946-15429" FBPartialPrefetchDuration="2500" FBPartialPrefetchRange="946-30552" FBFirstSegmentRange="946-40446" FBFirstSegmentDuration="5017" FBSecondSegmentRange="40447-109849" FBPrefetchSegmentRange="946-40446" FBPrefetchSegmentDuration="5017"><Initialization range="0-817"/></SegmentBase></Representation><Representation id="539736255848797v" bandwidth="225403" codecs="vp09.00.31.08.00.01.01.01.00" mimeType="video/mp4" sar="1:1" FBEncodingTag="dash_r2evevp9-r1gen2vp9_q70" FBContentLength="1072577" FBPlaybackResolutionMos="0:100,360:78.1,480:74.5,720:71.1" FBPlaybackResolutionMosConfidenceLevel="high" FBPlaybackResolutionCsvqm="0:100,360:94,480:92.1,720:88.7" FBAbrPolicyTags="" width="720" height="1280" frameRate="14947/500" FBQualityClass="hd" FBQualityLabel="540p"><BaseURL>https://scontent-lga3-3.cdninstagram.com/o1/v/t2/f2/m367/AQPzbfKcje1byrDvq8YR4AvduiVvNKxRwuW5eXcXb6B60mKOOZSq2S2G1G763vWRFSgYc4j3WfK69rUDY2H3Qsw9_yB33-gvjwaaQrU.mp4?_nc_cat=104&amp;_nc_sid=9ca052&amp;_nc_ht=scontent-lga3-3.cdninstagram.com&amp;_nc_ohc=OKOnrKt5yNcQ7kNvwEHQTMa&amp;efg=eyJ2ZW5jb2RlX3RhZyI6ImlnLXhwdmRzLmNsaXBzLmMyLUMzLmRhc2hfcjJldmV2cDktcjFnZW4ydnA5X3E3MCIsInZpZGVvX2lkIjpudWxsLCJvaWxfdXJsZ2VuX2FwcF9pZCI6OTM2NjE5NzQzMzkyNDU5LCJjbGllbnRfbmFtZSI6ImlnIiwieHB2X2Fzc2V0X2lkIjo3MDQzMTg2MzIwNTA1NTgsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjozOCwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&amp;ccb=17-1&amp;_nc_zt=28&amp;oh=00_AfO6gvz9F5m4B40F4xCWw8epgaulUF3aIpKOHw3YQyDKdA&amp;oe=685A16C9</BaseURL><SegmentBase indexRange="818-945" timescale="14947" FBMinimumPrefetchRange="946-26967" FBPartialPrefetchDuration="2500" FBPartialPrefetchRange="946-72074" FBFirstSegmentRange="946-105094" FBFirstSegmentDuration="5017" FBSecondSegmentRange="105095-262657" FBPrefetchSegmentRange="946-105094" FBPrefetchSegmentDuration="5017"><Initialization range="0-817"/></SegmentBase></Representation><Representation id="692076016698836v" bandwidth="388647" codecs="vp09.00.31.08.00.01.01.01.00" mimeType="video/mp4" sar="1:1" FBEncodingTag="dash_r2evevp9-r1gen2vp9_q80" FBContentLength="1849373" FBPlaybackResolutionMos="0:100,360:84.9,480:80.9,720:77" FBPlaybackResolutionMosConfidenceLevel="high" FBPlaybackResolutionCsvqm="0:100,360:96.3,480:95.1,720:92.6" FBAbrPolicyTags="" width="720" height="1280" frameRate="14947/500" FBQualityClass="hd" FBQualityLabel="640p"><BaseURL>https://scontent-lga3-3.cdninstagram.com/o1/v/t2/f2/m367/AQNKeV8ZzKEUh6GtiHZ4h2GHrWMG8klq-rNb-om-3WsZqFVCqBUChpttUn0VdtI-kb1HTSt-mqd-IUpda-e-1Ct5WQVjgGBUFKqZW6k.mp4?_nc_cat=108&amp;_nc_sid=9ca052&amp;_nc_ht=scontent-lga3-3.cdninstagram.com&amp;_nc_ohc=cAAJI8QKF3cQ7kNvwGPPIEp&amp;efg=eyJ2ZW5jb2RlX3RhZyI6ImlnLXhwdmRzLmNsaXBzLmMyLUMzLmRhc2hfcjJldmV2cDktcjFnZW4ydnA5X3E4MCIsInZpZGVvX2lkIjpudWxsLCJvaWxfdXJsZ2VuX2FwcF9pZCI6OTM2NjE5NzQzMzkyNDU5LCJjbGllbnRfbmFtZSI6ImlnIiwieHB2X2Fzc2V0X2lkIjo3MDQzMTg2MzIwNTA1NTgsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjozOCwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&amp;ccb=17-1&amp;_nc_zt=28&amp;oh=00_AfM3ZUHT7P7kDHSnQWdmkMNAZev3DqVh-ogoric6mwTCfw&amp;oe=685A2039</BaseURL><SegmentBase indexRange="818-945" timescale="14947" FBMinimumPrefetchRange="946-35848" FBPartialPrefetchDuration="2500" FBPartialPrefetchRange="946-120416" FBFirstSegmentRange="946-186220" FBFirstSegmentDuration="5017" FBSecondSegmentRange="186221-450247" FBPrefetchSegmentRange="946-186220" FBPrefetchSegmentDuration="5017"><Initialization range="0-817"/></SegmentBase></Representation><Representation id="1203160444128009v" bandwidth="586350" codecs="vp09.00.31.08.00.01.01.01.00" mimeType="video/mp4" sar="1:1" FBEncodingTag="dash_r2evevp9-r1gen2vp9_q90" FBContentLength="2790139" FBPlaybackResolutionMos="0:100,360:87.9,480:84.7,720:81.1" FBPlaybackResolutionMosConfidenceLevel="high" FBPlaybackResolutionCsvqm="0:100,360:97.1,480:96.4,720:94.7" FBAbrPolicyTags="avoid_on_cellular,avoid_on_cellular_intentional" width="720" height="1280" frameRate="14947/500" FBQualityClass="hd" FBQualityLabel="720p"><BaseURL>https://scontent-lga3-3.cdninstagram.com/o1/v/t2/f2/m367/AQNKBhbA4fJfoUsBrS5L9rvBcEEYPsiDNkpGhHUTAsvNz9FVH3sFq-5BGCTrhXqE-9OOrf6ZXcYgc1ZyeyjkIhKhwPqXulbXwQhETiE.mp4?_nc_cat=106&amp;_nc_sid=9ca052&amp;_nc_ht=scontent-lga3-3.cdninstagram.com&amp;_nc_ohc=hR5K7-pJIjYQ7kNvwG0KIvy&amp;efg=eyJ2ZW5jb2RlX3RhZyI6ImlnLXhwdmRzLmNsaXBzLmMyLUMzLmRhc2hfcjJldmV2cDktcjFnZW4ydnA5X3E5MCIsInZpZGVvX2lkIjpudWxsLCJvaWxfdXJsZ2VuX2FwcF9pZCI6OTM2NjE5NzQzMzkyNDU5LCJjbGllbnRfbmFtZSI6ImlnIiwieHB2X2Fzc2V0X2lkIjo3MDQzMTg2MzIwNTA1NTgsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjozOCwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&amp;ccb=17-1&amp;_nc_zt=28&amp;oh=00_AfN0FumICc3gocLrtUbwpD0S_CL9_j6VWpruUTggbVZPxg&amp;oe=685A2BA3</BaseURL><SegmentBase indexRange="818-945" timescale="14947" FBMinimumPrefetchRange="946-42984" FBPartialPrefetchDuration="2500" FBPartialPrefetchRange="946-182401" FBFirstSegmentRange="946-291238" FBFirstSegmentDuration="5017" FBSecondSegmentRange="291239-676222" FBPrefetchSegmentRange="946-291238" FBPrefetchSegmentDuration="5017"><Initialization range="0-817"/></SegmentBase></Representation></AdaptationSet><AdaptationSet id="1" contentType="audio" subsegmentStartsWithSAP="1" subsegmentAlignment="true"><Representation id="4140189246302039ad" bandwidth="43137" codecs="mp4a.40.5" mimeType="audio/mp4" FBAvgBitrate="43137" audioSamplingRate="44100" FBEncodingTag="dash_ln_heaac_vbr3_audio" FBContentLength="206423" FBPaqMos="87.06" FBAbrPolicyTags="" FBDefaultQuality="1"><AudioChannelConfiguration schemeIdUri="urn:mpeg:dash:23003:3:audio_channel_configuration:2011" value="2"/><BaseURL>https://scontent-lga3-2.cdninstagram.com/o1/v/t16/f2/m69/AQPlt9RDt-DmGSWZPircoX-bty88IKciKTjgMgf8ncmxMLLWPx6KfyLS34HDZXRixrrFEW5_P-TAoR7vL97OV22_.mp4?strext=1&amp;_nc_cat=107&amp;_nc_sid=9ca052&amp;_nc_ht=scontent-lga3-2.cdninstagram.com&amp;_nc_ohc=opLE557_YjcQ7kNvwGzrtJj&amp;efg=eyJ2ZW5jb2RlX3RhZyI6ImlnLXhwdmRzLmNsaXBzLmMyLUMzLmRhc2hfbG5faGVhYWNfdmJyM19hdWRpbyIsInZpZGVvX2lkIjpudWxsLCJvaWxfdXJsZ2VuX2FwcF9pZCI6OTM2NjE5NzQzMzkyNDU5LCJjbGllbnRfbmFtZSI6ImlnIiwieHB2X2Fzc2V0X2lkIjo3MDQzMTg2MzIwNTA1NTgsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjozOCwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&amp;ccb=17-1&amp;_nc_zt=28&amp;oh=00_AfP99wtyKoO-gqUnlUW2zh_xfD_6sc1CVQsK6EKHlSTD1g&amp;oe=685A0A05</BaseURL><SegmentBase indexRange="824-1095" timescale="44100" FBMinimumPrefetchRange="1096-1428" FBPartialPrefetchDuration="2500" FBPartialPrefetchRange="1096-14369" FBFirstSegmentRange="1096-12066" FBFirstSegmentDuration="2021" FBSecondSegmentRange="12067-24132" FBPrefetchSegmentRange="1096-24132" FBPrefetchSegmentDuration="4017"><Initialization range="0-823"/></SegmentBase></Representation></AdaptationSet></Period></MPD>\n',
                      number_of_qualities: 4,
                    },
                    has_audio: true,
                    tracking_token:
                      "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiNDQzYjgyZjVhNmExNDY5Mjk3NzUwYTFiNDgxNDFhYjAzNjIyNTMzMDUwMDM1OTE0OTY5In0sInNpZ25hdHVyZSI6IiJ9",
                    video_url:
                      "https://scontent-lga3-3.cdninstagram.com/o1/v/t16/f2/m86/AQOtWzDoaQkqcah0vnQQ9OiZsZO_7DqXWlZS98KgVeme4ytLMOPYmhG9xprV3izReal1QXGlLQJHeYZPpucgpGowYKulh3AmomTiECc.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=110&vs=1123914736090327_2004971061&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNzRGRTM0NzIzQUVFNDBENTVGQUVEOTdCM0MzQUU4NV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRERLYVIydGxzaGYwMWtIQUdyaE5SaWZ3ZFFIYnFfRUFBQUYVAgLIARIAKAAYABsAFQAAJtLPi%2FW6684%2FFQIoAkMzLBdAQwztkWhysBgSZGFzaF9iYXNlbGluZV8xX3YxEQB1%2Fgdl5p0BAA%3D%3D&_nc_rid=443b81e6a9&ccb=9-4&oh=00_AfMg9NUoS_RCVGxJzHIQeppcVco4FTbXjoq5xaS5i5o3AA&oe=685632F7&_nc_sid=8b3546",
                    video_view_count: 1870,
                    edge_media_to_caption: {
                      edges: [],
                    },
                    edge_media_to_comment: {
                      count: 14,
                    },
                    comments_disabled: false,
                    taken_at_timestamp: 1746059630,
                    edge_liked_by: {
                      count: 131,
                    },
                    edge_media_preview_like: {
                      count: 131,
                    },
                    location: null,
                    nft_asset_info: null,
                    thumbnail_src:
                      "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfPtuS1pX4lCrFcqaqf28LYqOKhm388RGITip3ezIQa3xg&oe=685A1889&_nc_sid=8b3546",
                    thumbnail_tall_src:
                      "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfN3JWSxHXGRcVbzi4bEP0e42CF-gmZRTwPGLuprdlJGuQ&oe=685A1889&_nc_sid=8b3546",
                    thumbnail_resources: [
                      {
                        src: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfMTtR_qbPhnbuudBcbRh_hbPXzrNUyY2-bhqZ85cQrazA&oe=685A1889&_nc_sid=8b3546",
                        config_width: 150,
                        config_height: 150,
                      },
                      {
                        src: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfNRkH10wSAf-1v4_p9lzWmsvBBmZSDAGZUriikU87ZjoA&oe=685A1889&_nc_sid=8b3546",
                        config_width: 240,
                        config_height: 240,
                      },
                      {
                        src: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfM4_oFn-y-n-R9WgA10Ltmy3A3weV0m6JGaUfQ5Nx72dA&oe=685A1889&_nc_sid=8b3546",
                        config_width: 320,
                        config_height: 320,
                      },
                      {
                        src: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfOj-8tYyymreaxMKp97bJF-iOIKkJLDBgik_bbBcF9dRg&oe=685A1889&_nc_sid=8b3546",
                        config_width: 480,
                        config_height: 480,
                      },
                      {
                        src: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/491901123_9680674652022458_2870310738491256504_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=3VMXYLESR9UQ7kNvwHFuMDk&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfPtuS1pX4lCrFcqaqf28LYqOKhm388RGITip3ezIQa3xg&oe=685A1889&_nc_sid=8b3546",
                        config_width: 640,
                        config_height: 640,
                      },
                    ],
                    felix_profile_grid_crop: null,
                    tall_profile_grid_crop: null,
                    profile_grid_thumbnail_fitting_style: "UNSET",
                    coauthor_producers: [],
                    viewer_can_reshare: true,
                    like_and_view_counts_disabled: false,
                    product_type: "clips",
                    clips_music_attribution_info: {
                      artist_name: "adrianhorning",
                      song_name: "Original audio",
                      uses_original_audio: true,
                      should_mute_audio: false,
                      should_mute_audio_reason: "",
                      audio_id: "1052522106930425",
                    },
                  },
                },
              ],
            },
            edge_media_collections: {
              count: 0,
              page_info: {
                has_next_page: false,
                end_cursor: null,
              },
              edges: [],
            },
            edge_related_profiles: {
              edges: [
                {
                  node: {
                    id: "66873381803",
                    full_name: "ally krinsky",
                    is_private: false,
                    is_verified: false,
                    profile_pic_url:
                      "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/465249338_1115706923297633_2956285260068952346_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2QHGD17MFSxvG6A4al-hcbMWJBsese4bMwMX39i8kBtCx0S4j1OYDyxMqJNJrP1lEEI&_nc_ohc=Tsg6TtnhEjYQ7kNvwGMqyjy&_nc_gid=SOClLZ7awnLvrffwVXt_dA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfMROscsMYIyI5Fk8bU4J0EDI0TAVDiLmama26HDm3Sb5g&oe=685A28B1&_nc_sid=8b3546",
                    username: "itsallykrinsky",
                  },
                },
              ],
            },
          },
        },
      },
      params: [
        {
          name: "handle",
          type: "string",
          required: true,
          placeholder: "jane",
          description: "Instagram handle",
        },
        instagramRegionParam,
        {
          name: "trim",
          type: "boolean",
          required: false,
          description: "Set to true for a trimmed response.",
          fullDescription: "Set to true to get a trimmed response",
          placeholder: false,
        },
      ],
    },
    {
      name: "Basic Profile",
      method: "GET",
      description: "Get profile details without posts using a numeric userId. Usually faster than Profile.",
      fullDescription:
        "Fetches a lightweight Instagram profile summary by user ID, returning username, full name, biography, profile picture URL, verification status, follower count, following count, media count, and account privacy and type. Ideal for quick lookups or enrichment when you already have the numeric user ID. Use this when speed matters and you do not need posts. It skips the post-fetching and enrichment calls made by [Profile](https://docs.scrapecreators.com/v1/instagram/profile), so it is usually faster. Response times can vary.",
      path: "/v1/instagram/basic-profile",
      params: [
        {
          name: "userId",
          type: "string",
          required: false,
          description: "Numeric Instagram user ID.",
          fullDescription: "Instagram user id",
          placeholder: "314216",
        },
      ],
      sampleResponse: {
        friendship_status: null,
        gating: null,
        is_memorialized: false,
        is_private: false,
        has_story_archive: null,
        supervision_info: null,
        is_regulated_c18: false,
        regulated_news_in_locations: [],
        bio_links: [],
        linked_fb_info: null,
        text_post_app_badge_label: "zuck",
        show_text_post_app_badge: true,
        username: "zuck",
        text_post_new_post_count: null,
        pk: "314216",
        live_broadcast_visibility: null,
        live_broadcast_id: null,
        profile_pic_url:
          "https://instagram.fpoz4-1.fna.fbcdn.net/v/t51.2885-19/550234512_18532404670058217_8758519395071163708_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fpoz4-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QENWmroLq0Z2oxDXF-wYN4Txpcg88E2n5GZTMYtQgXKAlUWi1gMsQQilbgL7mYspgA&_nc_ohc=vS_PAWzWFjcQ7kNvwEe9m50&_nc_gid=AOVYXTTsY5VI85UshvRoHA&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_AfcUDbyLkAcHCLaaiVpvfv4AvlKuZUdsos_eZmuWHS02NQ&oe=68EB29FB&_nc_sid=7d3ac5",
        hd_profile_pic_url_info: {
          url: "https://instagram.fpoz4-1.fna.fbcdn.net/v/t51.2885-19/550234512_18532404670058217_8758519395071163708_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fpoz4-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QENWmroLq0Z2oxDXF-wYN4Txpcg88E2n5GZTMYtQgXKAlUWi1gMsQQilbgL7mYspgA&_nc_ohc=vS_PAWzWFjcQ7kNvwEe9m50&_nc_gid=AOVYXTTsY5VI85UshvRoHA&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_AfcBW_k3ngIbA43oUKKZ9SPx-FtlrQSSbOWg8npnXGqCcg&oe=68EB29FB&_nc_sid=7d3ac5",
        },
        is_unpublished: false,
        latest_reel_media: 0,
        has_profile_pic: null,
        profile_pic_genai_tool_info: [],
        biography: "I build stuff",
        full_name: "Mark Zuckerberg",
        is_verified: true,
        show_account_transparency_details: true,
        account_type: 3,
        follower_count: 16101999,
        mutual_followers_count: null,
        profile_context_links_with_user_ids: null,
        address_street: null,
        city_name: null,
        is_business: false,
        zip: null,
        biography_with_entities: {
          entities: [],
        },
        category: null,
        should_show_category: false,
        account_badges: [],
        ai_agent_type: null,
        external_lynx_url: null,
        external_url: "",
        pronouns: [],
        transparency_label: null,
        transparency_product: null,
        has_chaining: null,
        remove_message_entrypoint: null,
        fbid_v2: "17841401746480004",
        is_embeds_disabled: false,
        is_professional_account: null,
        following_count: 617,
        media_count: 409,
        total_clips_count: 1,
        latest_besties_reel_media: null,
        reel_media_seen_timestamp: null,
        id: "314216",
      },
    },
    {
      name: "Posts",
      method: "GET",
      description: "Get public posts and reels with pagination. Play counts may be inaccurate and exclude Facebook views. Check access-response messages, not just HTTP status. `is_paid_partnership` is null when it cannot be verified.",
      fullDescription:
        "Returns a paginated feed of a user's public Instagram posts, including reels, photos, videos, and carousels. Each item includes media type, shortcode, caption text, like count, comment count, play count, video URLs, image URLs, tagged users, and the published time in `items[].created_at` as an ISO 8601 UTC date. When supplied by Instagram, the media-level `fbid` is also returned. The original Unix timestamp remains available in `items[].taken_at`. Play counts reflect Instagram-only views and exclude cross-posted Facebook views. items[].comment_count is Instagram’s public media count, not a count of returned top-level comments. It is not guaranteed to match Post/Reel Info or the Instagram Graph API. Supports cursor-based pagination via next_max_id for scrolling through the full timeline." + "\n\n" + instagramPostsStateDocs + "\n\n" + "Play counts can sometimes be inaccurate. Access-response examples distinguish confirmed age gates, restrictions, and unavailable profiles; existing legacy responses are retained. `is_paid_partnership` is true or false when verified, or null if unavailable or its lookup fails. It is a paid-partnership disclosure, not proof that a post is currently running as an ad.",
      path: "/v2/instagram/user/posts",
      responseStates: instagramPostsStateEntries,
      errorResponseExamples: {
        403: instagramPostsStateExamples.ageRestricted,
        404: instagramPostsStateExamples.restricted,
      },
      paginationField: "next_max_id",
      responseFields: [
        {
          "path": "items[0].video_versions[0].url",
          "description": "If the post is video, this is the URL of the video"
        },
        {
          "path": "items[0].play_count",
          "description": "Video play count. Use this as the main play metric."
        },
        {
          "path": "items[0].boost_unavailable_reason",
          "description": "Why Instagram considers this post ineligible for boosting, not whether an ad is running. Null means no reason was returned; it does not mean the post is not promoted."
        }
      ],
      sampleResponse: {
        profile_grid_items: null,
        profile_grid_items_cursor: null,
        pinned_profile_grid_items_ids: null,
        special_empty_state: null,
        num_results: 12,
        more_available: true,
        items: [
          {
            pk: "3600545900919030401",
            id: "3600545900919030401_260462810",
            fbid: "18362930887133514",
            device_timestamp: 1743438518281933,
            caption_is_edited: false,
            strong_id__: "3600545900919030401_260462810",
            deleted_reason: 0,
            has_shared_to_fb: 0,
            has_delayed_metadata: false,
            mezql_token: "",
            share_count_disabled: false,
            should_request_ads: false,
            is_reshare_of_text_post_app_media_in_ig: false,
            integrity_review_decision: "pending",
            client_cache_key: "MzYwMDU0NTkwMDkxOTAzMDQwMQ==.3",
            is_visual_reply_commenter_notice_enabled: true,
            like_and_view_counts_disabled: false,
            is_post_live_clips_media: false,
            is_quiet_post: false,
            profile_grid_thumbnail_fitting_style: "UNSET",
            comment_threading_enabled: true,
            is_unified_video: false,
            commerciality_status: "not_commercial",
            has_privately_liked: false,
            filter_type: 0,
            taken_at: 1743438570,
            created_at: "2025-03-31T16:29:30.000Z",
            usertags: {
              in: [
                {
                  position: [0, 0],
                  user: {
                    pk: "212690485",
                    pk_id: "212690485",
                    id: "212690485",
                    username: "danabeers",
                    full_name: "Dana Beers",
                    is_private: false,
                    strong_id__: "212690485",
                    is_verified: false,
                    profile_pic_id: "2989988489592932804_212690485",
                    profile_pic_url:
                      "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/318474429_599920705227150_928609980618355333_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=106&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=H0lCS7PRNvAQ7kNvgFXA75S&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYGujB22ITyWFJ2IJJj0RbJZ4eci7daC1XAPF9PjYiekJg&oe=67F08F1A&_nc_sid=ee9879",
                  },
                },
              ],
            },
            photo_of_you: false,
            can_see_insights_as_brand: false,
            media_type: 2,
            code: "DH3tWudxIKB",
            caption: {
              bit_flags: 0,
              created_at: 1743438572,
              created_at_utc: 1743438572,
              did_report_as_spam: false,
              is_ranked_comment: false,
              pk: "18362930947133514",
              share_enabled: false,
              content_type: "comment",
              media_id: "3600545900919030401",
              status: "Active",
              type: 1,
              user_id: "260462810",
              strong_id__: "18362930947133514",
              text: "Dana is neglecting a pretty important level of the food pyramid @danabeers @francisccellis",
              user: {
                pk: "260462810",
                pk_id: "260462810",
                id: "260462810",
                username: "barstoolsports",
                full_name: "Barstool Sports",
                is_private: false,
                is_unpublished: false,
                strong_id__: "260462810",
                fbid_v2: "17841401404304069",
                is_verified: true,
                profile_pic_id: "2231147078699318026_260462810",
                profile_pic_url:
                  "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYE-thied1POUY7OjMrTCxZ_xUJKYVQlZqNm52hKfkoL0w&oe=67F09134&_nc_sid=ee9879",
              },
              is_covered: false,
              private_reply_status: 0,
            },
            sharing_friction_info: {
              bloks_app_url: null,
              should_have_sharing_friction: false,
              sharing_friction_payload: null,
            },
            timeline_pinned_user_ids: [],
            play_count: 35499,
            has_views_fetching: true,
            ig_play_count: 35499,
            creator_viewer_insights: [],
            display_uri:
              "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-15/487087476_18512111989046811_4084507776030554642_n.jpg?stp=c0.280.720.720a_dst-jpg_e15_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=103&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=8g-Cax0RtvwQ7kNvgHeH6jX&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYGqFcLq5SSunfntHrnsPFkav_Suj3uhHLvrGRLxITVeQw&oe=67F08F96&_nc_sid=ee9879",
            fb_user_tags: { in: [] },
            coauthor_producers: [],
            coauthor_producer_can_see_organic_insights: false,
            invited_coauthor_producers: [],
            is_in_profile_grid: false,
            profile_grid_control_enabled: false,
            media_cropping_info: {
              four_by_three_crop: {
                crop_left: 0,
                crop_right: 1,
                crop_top: 0.03597122302158274,
                crop_bottom: 0.7856115107913669,
              },
            },
            user: {
              fbid_v2: "17841401404304069",
              feed_post_reshare_disabled: false,
              full_name: "Barstool Sports",
              id: "260462810",
              is_private: false,
              is_unpublished: false,
              pk: "260462810",
              pk_id: "260462810",
              show_account_transparency_details: true,
              strong_id__: "260462810",
              third_party_downloads_enabled: 1,
              username: "barstoolsports",
              account_type: 2,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 347,
                url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYGbXeXAZwtXsl3IoEw72PyzVd7YkzEId35UPKfNdoAiOA&oe=67F09134&_nc_sid=ee9879",
                width: 347,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYFEU7S9qsMwzziLrqnusGme7KSs-ji4YcuDMUhqTp-pdQ&oe=67F09134&_nc_sid=ee9879",
                  width: 320,
                },
              ],
              is_verified: true,
              profile_pic_id: "2231147078699318026_260462810",
              profile_pic_url:
                "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYE-thied1POUY7OjMrTCxZ_xUJKYVQlZqNm52hKfkoL0w&oe=67F09134&_nc_sid=ee9879",
              transparency_product_enabled: false,
              is_embeds_disabled: false,
            },
            owner: {
              fbid_v2: "17841401404304069",
              feed_post_reshare_disabled: false,
              full_name: "Barstool Sports",
              id: "260462810",
              is_private: false,
              is_unpublished: false,
              pk: "260462810",
              pk_id: "260462810",
              show_account_transparency_details: true,
              strong_id__: "260462810",
              third_party_downloads_enabled: 1,
              username: "barstoolsports",
              account_type: 2,
              can_see_quiet_post_attribution: true,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 347,
                url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYGbXeXAZwtXsl3IoEw72PyzVd7YkzEId35UPKfNdoAiOA&oe=67F09134&_nc_sid=ee9879",
                width: 347,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYFEU7S9qsMwzziLrqnusGme7KSs-ji4YcuDMUhqTp-pdQ&oe=67F09134&_nc_sid=ee9879",
                  width: 320,
                },
              ],
              is_verified: true,
              profile_pic_id: "2231147078699318026_260462810",
              profile_pic_url:
                "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYE-thied1POUY7OjMrTCxZ_xUJKYVQlZqNm52hKfkoL0w&oe=67F09134&_nc_sid=ee9879",
              transparency_product_enabled: false,
              is_embeds_disabled: false,
            },
            image_versions2: {
              candidates: [
                {
                  width: 720,
                  height: 1280,
                  url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-15/487087476_18512111989046811_4084507776030554642_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi43MjB4MTI4MC5zZHIuZjc1NzYxLmRlZmF1bHRfY292ZXJfZnJhbWUifQ&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=103&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=8g-Cax0RtvwQ7kNvgHeH6jX&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzYwMDU0NTkwMDkxOTAzMDQwMQ%3D%3D.3-ccb7-5&oh=00_AYGBhv1Sb2MbaplLmQqWLMweKKZIHLCNithU6vuu7eTVBw&oe=67F08F96&_nc_sid=ee9879",
                },
              ],
              additional_candidates: {
                igtv_first_frame: {
                  width: 640,
                  height: 1136,
                  url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-15/487676201_1301004624302532_8271586767467241136_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=dSvD25R_BfUQ7kNvgFJ6Gju&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYEs34hm0EA8d6l1it-2L6U5fm9PglrAgGdaDi1ogz81mQ&oe=67F0B285&_nc_sid=ee9879",
                },
                first_frame: {
                  width: 640,
                  height: 1136,
                  url: "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-15/487676201_1301004624302532_8271586767467241136_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=dSvD25R_BfUQ7kNvgFJ6Gju&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYEs34hm0EA8d6l1it-2L6U5fm9PglrAgGdaDi1ogz81mQ&oe=67F0B285&_nc_sid=ee9879",
                },
                smart_frame: null,
              },
              scrubber_spritesheet_info_candidates: {
                default: {
                  video_length: 76.717,
                  thumbnail_width: 100,
                  thumbnail_height: 178,
                  thumbnail_duration: 0.7306380952380952,
                  sprite_urls: [
                    "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-15/487793384_587822330938532_7049470176872645937_n.jpg?_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=KnRdrsGznxAQ7kNvgHJi-5x&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYHAIbpqbAmXxvJLmrKjQyqNQAAgZPYgHq8rZBqaTWZmTg&oe=67F0A810&_nc_sid=ee9879",
                  ],
                  thumbnails_per_row: 15,
                  total_thumbnail_num_per_sprite: 105,
                  max_thumbnails_per_sprite: 105,
                  sprite_width: 1500,
                  sprite_height: 1246,
                  rendered_width: 96,
                  file_size_kb: 303,
                },
              },
            },
            original_width: 720,
            original_height: 1280,
            is_artist_pick: false,
            media_reposter_bottomsheet_enabled: false,
            enable_media_notes_production: false,
            product_type: "clips",
            is_paid_partnership: false,
            music_metadata: null,
            organic_tracking_token:
              "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiOWI2MWIzN2JjYmViNDU2YzlkYjY5NDQzZTJhNTE3MWQzNjAwNTQ1OTAwOTE5MDMwNDAxIn0sInNpZ25hdHVyZSI6IiJ9",
            is_third_party_downloads_eligible: true,
            ig_media_sharing_disabled: false,
            are_remixes_crosspostable: true,
            boost_unavailable_identifier: null,
            boost_unavailable_reason: null,
            boost_unavailable_reason_v2: [],
            subscribe_cta_visible: false,
            is_cutout_sticker_allowed: false,
            cutout_sticker_info: [],
            gen_ai_detection_method: { detection_method: "NONE" },
            fb_aggregated_like_count: 0,
            fb_aggregated_comment_count: 0,
            has_high_risk_gen_ai_inform_treatment: false,
            open_carousel_show_follow_button: false,
            is_tagged_media_shared_to_viewer_profile_grid: false,
            should_show_author_pog_for_tagged_media_shared_to_profile_grid: false,
            is_eligible_for_media_note_recs_nux: false,
            is_social_ufi_disabled: false,
            is_eligible_for_meta_ai_share: true,
            meta_ai_suggested_prompts: [],
            can_reply: false,
            floating_context_items: [],
            is_eligible_content_for_post_roll_ad: false,
            is_open_to_public_submission: false,
            can_view_more_preview_comments: false,
            preview_comments: [],
            comment_count: 12,
            hide_view_all_comment_entrypoint: false,
            inline_composer_display_condition: "impression_trigger",
            is_comments_gif_composer_enabled: true,
            comment_inform_treatment: {
              action_type: null,
              should_have_inform_treatment: false,
              text: "",
              url: null,
            },
            has_liked: false,
            like_count: 387,
            video_sticker_locales: ["en", "es"],
            is_dash_eligible: 1,
            number_of_qualities: 3,
            video_versions: [
              {
                bandwidth: null,
                height: 853,
                type: 101,
                url: "https://instagram.fcps3-1.fna.fbcdn.net/o1/v/t16/f2/m86/AQOuysx_TlOyB645kaTBD2015jKy3wl-Ib7HAikfIUB9KF1UD-8levUEpgQYBbWly2Z1XAzM1KTExlC77o9kTz12TJgDfklLEWRzCXI.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=111&vs=1177739773351722_966259887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9FNDRCOTJGMEY1OUQzMkNCREE1RTEwNDIzMTBBN0I4RV92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dPWGM5Undqd1BXc3dpVUhBRXNvczdrZkpzTm1icV9FQUFBRhUCAsgBACgAGAAbABUAACbE6eXr6qDMPxUCKAJDMywXQFMnjU%2FfO2QYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYEvV59EXWzejKnARyETMbkJLSpqYLvyYtjSXydlW1hWvQ&oe=67ECBBBF&_nc_sid=ee9879",
                width: 480,
              },
            ],
            video_duration: 76.717,
            has_audio: true,
            clips_tab_pinned_user_ids: [],
            clips_metadata: {
              breaking_content_info: null,
              breaking_creator_info: null,
              clips_creation_entry_point: "feed",
              featured_label: null,
              is_public_chat_welcome_video: false,
              is_shared_to_fb: false,
              professional_clips_upsell_type: 0,
              reels_on_the_rise_info: null,
              show_tips: null,
              achievements_info: {
                num_earned_achievements: null,
                show_achievements: false,
              },
              additional_audio_info: {
                additional_audio_username: null,
                audio_reattribution_info: { should_allow_restore: false },
              },
              asset_recommendation_info: null,
              audio_ranking_info: {
                best_audio_cluster_id: "1023190293029530",
              },
              audio_type: "original_sounds",
              branded_content_tag_info: { can_add_tag: false },
              challenge_info: null,
              content_appreciation_info: {
                enabled: false,
                entry_point_container: null,
              },
              contextual_highlight_info: null,
              cutout_sticker_info: [],
              disable_use_in_clips_client_cache: false,
              external_media_info: null,
              is_fan_club_promo_video: null,
              merchandising_pill_info: null,
              music_canonical_id: "18517680835008140",
              music_info: null,
              nux_info: null,
              original_sound_info: {
                allow_creator_to_rename: true,
                audio_asset_id: "637972945749202",
                attributed_custom_audio_asset_id: null,
                can_remix_be_shared_to_fb: false,
                can_remix_be_shared_to_fb_expansion: false,
                duration_in_ms: 76717,
                formatted_clips_media_count: null,
                hide_remixing: true,
                ig_artist: {
                  pk: "260462810",
                  pk_id: "260462810",
                  id: "260462810",
                  username: "barstoolsports",
                  full_name: "Barstool Sports",
                  is_private: false,
                  strong_id__: "260462810",
                  is_verified: true,
                  profile_pic_id: "2231147078699318026_260462810",
                  profile_pic_url:
                    "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYE-thied1POUY7OjMrTCxZ_xUJKYVQlZqNm52hKfkoL0w&oe=67F09134&_nc_sid=ee9879",
                },
                is_audio_automatically_attributed: false,
                is_eligible_for_audio_effects: true,
                is_eligible_for_vinyl_sticker: true,
                is_explicit: false,
                is_original_audio_download_eligible: true,
                is_reuse_disabled: false,
                is_xpost_from_fb: false,
                music_canonical_id: null,
                oa_owner_is_music_artist: false,
                original_audio_subtype: "default",
                original_audio_title: "Original audio",
                original_media_id: "3600545900919030401",
                progressive_download_url:
                  "https://video.fcps3-1.fna.fbcdn.net/o1/v/t2/f2/m69/AQOck_jtLI2Ol372qpWxWqY8yn-oUZR1axbswFvc-_cstMG9yp8tDp5pJyoNW1ia8i-fAMQyqi6OdaVzrA7x3p86.mp4?strext=1&_nc_cat=101&_nc_oc=Adm50XCeN7eEPjYmkE2IDnJfgFl2YaCcqzcJ19JQU7wLN28NWL01e0X1epZxVK2R2_aUpb3SkPWVmq0EEQU1Mk0L&_nc_sid=8bf8fe&_nc_ht=video.fcps3-1.fna.fbcdn.net&_nc_ohc=A-9CG2QWVUYQ7kNvgEalDST&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5BVURJT19PTkxZLi5DMy4wLnByb2dyZXNzaXZlX2F1ZGlvIiwieHB2X2Fzc2V0X2lkIjo1MTY2NTEyNTEyNjc4NzUsInZpX3VzZWNhc2VfaWQiOjEwMDk5LCJkdXJhdGlvbl9zIjo3NiwidXJsZ2VuX3NvdXJjZSI6Ind3dyJ9&ccb=17-1&_nc_zt=28&oh=00_AYE0CpOUt_o20QYLS7IY6FoAnU4dfvQ7BIeL9Hz_M_GLjg&oe=67F0AC09",
                should_mute_audio: false,
                time_created: 1743438574,
                trend_rank: null,
                previous_trend_rank: null,
                overlap_duration_in_ms: null,
                audio_asset_start_time_in_ms: null,
                audio_filter_infos: [],
                audio_parts: [],
                audio_parts_by_filter: [],
                consumption_info: {
                  display_media_id: null,
                  is_bookmarked: false,
                  is_trending_in_clips: false,
                  should_mute_audio_reason: "",
                  should_mute_audio_reason_type: null,
                },
                xpost_fb_creator_info: null,
                fb_downstream_use_xpost_metadata: {
                  downstream_use_xpost_deny_reason: "NONE",
                },
              },
              originality_info: null,
              reusable_text_attribute_string:
                "Dana hasn’t had a vegetable in days",
              reusable_text_info: [
                {
                  id: "18362930941133514",
                  text: "Dana hasn’t had a vegetable in days",
                  start_time_ms: 0,
                  end_time_ms: 15900,
                  width: 0.9957591178965224,
                  height: 0.13979007633587787,
                  offset_x: 0.49999999999999994,
                  offset_y: 0.5894561214301423,
                  z_index: 0,
                  rotation_degree: 0,
                  scale: 1,
                  alignment: "center",
                  colors: [{ count: 35, hex_rgba_color: "#ffffffff" }],
                  text_format_type: "ig_squeeze",
                  font_size: 37.02390280187842,
                  text_emphasis_mode: "default",
                  is_animated: 0,
                },
              ],
              shopping_info: null,
              show_achievements: false,
              template_info: null,
              viewer_interaction_settings: null,
            },
            clips_text: [],
            can_viewer_save: true,
            can_viewer_reshare: true,
            shop_routing_user_id: null,
            is_organic_product_tagging_eligible: false,
            igbio_product: null,
            product_suggestions: [],
            commerce_integrity_review_decision: "",
            is_reuse_allowed: false,
            has_more_comments: true,
            max_num_visible_preview_comments: 2,
            explore_hide_comments: false,
            url: "https://www.instagram.com/barstoolsports/p/DH3tWudxIKB/",
          },
        ],
        next_max_id: "3599731065704772932_260462810",
        user: {
          pk: "260462810",
          pk_id: "260462810",
          username: "barstoolsports",
          full_name: "Barstool Sports",
          is_private: false,
          is_active_on_text_post_app: true,
          strong_id__: "260462810",
          profile_grid_display_type: "default",
          id: "260462810",
          is_verified: true,
          profile_pic_id: "2231147078699318026_260462810",
          profile_pic_url:
            "https://instagram.fcps3-1.fna.fbcdn.net/v/t51.2885-19/84158194_513031692653050_7931868730928136192_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=instagram.fcps3-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QGkkhOhhuhe2gKjdC25XpoTh0oLgbcvOdFzsOI8KUKAOUyCVoZjtPOQERMK43ysUldXL4DA2XAqd_owFW2XI2pL&_nc_ohc=cHJtbr8nvvMQ7kNvgG8KI0z&_nc_gid=SN-QnazVX0vPrGxNhTJbpA&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AYE-thied1POUY7OjMrTCxZ_xUJKYVQlZqNm52hKfkoL0w&oe=67F09134&_nc_sid=ee9879",
        },
        auto_load_more_enabled: false,
        status: "ok",
      },
      trimmedResponse: {
        items: [
          {
            id: "3644028144127958689_59042353222",
            code: "DKSMEpKRd6h",
            media_type: 2,
            taken_at: 1748622051,
            caption: {
              bit_flags: 0,
              created_at: 1748622053,
              created_at_utc: 1748622053,
              did_report_as_spam: false,
              is_ranked_comment: false,
              pk: "17916912093071427",
              share_enabled: false,
              content_type: "comment",
              media_id: "3644028144127958689",
              status: "Active",
              type: 1,
              user_id: "59042353222",
              strong_id__: "17916912093071427",
              text: "5 best college baseball regional plays for day 1",
              user: {
                pk: "59042353222",
                pk_id: "59042353222",
                id: "59042353222",
                full_name: "Carson Szeder",
                is_private: false,
                is_unpublished: false,
                strong_id__: "59042353222",
                fbid_v2: "17841459076660294",
                username: "carsoncantcode",
                is_verified: true,
                profile_pic_id: "3318246086567523250_59042353222",
                profile_pic_url:
                  "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfP_ozLRxIquMfrVuFJ1MP_CwqFycc2hoq8Xc9x89Tyx_g&oe=685A4097&_nc_sid=ee9879",
              },
              is_covered: false,
              private_reply_status: 0,
            },
            play_count: 2647,
            ig_play_count: 2643,
            comment_count: 7,
            like_count: 29,
            display_uri:
              "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfOIfw4eK3gmQ8rB8XmU3AgCiDHwFyd4oi4o_VEuOBoWOg&oe=685A1A4E&_nc_sid=ee9879",
            user: {
              fbid_v2: "17841459076660294",
              feed_post_reshare_disabled: false,
              full_name: "Carson Szeder",
              id: "59042353222",
              is_private: false,
              is_unpublished: false,
              pk: "59042353222",
              pk_id: "59042353222",
              show_account_transparency_details: true,
              strong_id__: "59042353222",
              third_party_downloads_enabled: 1,
              account_type: 3,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 633,
                url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfMSK6EX4bRxpdThMOgOdvKaORBx3RCo1QjtMxsbHx813A&oe=685A4097&_nc_sid=ee9879",
                width: 633,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfNOvmXHru1CI6pJxyfmTlcl9UwzjKz6kH-b_YFGsvKQ9g&oe=685A4097&_nc_sid=ee9879",
                  width: 320,
                },
              ],
              is_verified: true,
              profile_pic_id: "3318246086567523250_59042353222",
              profile_pic_url:
                "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfP_ozLRxIquMfrVuFJ1MP_CwqFycc2hoq8Xc9x89Tyx_g&oe=685A4097&_nc_sid=ee9879",
              transparency_product_enabled: false,
              username: "carsoncantcode",
              is_embeds_disabled: false,
              eligible_for_text_app_activation_badge: false,
            },
            owner: {
              fbid_v2: "17841459076660294",
              feed_post_reshare_disabled: false,
              full_name: "Carson Szeder",
              id: "59042353222",
              is_private: false,
              is_unpublished: false,
              pk: "59042353222",
              pk_id: "59042353222",
              show_account_transparency_details: true,
              strong_id__: "59042353222",
              third_party_downloads_enabled: 1,
              can_see_quiet_post_attribution: true,
              account_type: 3,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 633,
                url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfMSK6EX4bRxpdThMOgOdvKaORBx3RCo1QjtMxsbHx813A&oe=685A4097&_nc_sid=ee9879",
                width: 633,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfNOvmXHru1CI6pJxyfmTlcl9UwzjKz6kH-b_YFGsvKQ9g&oe=685A4097&_nc_sid=ee9879",
                  width: 320,
                },
              ],
              is_verified: true,
              profile_pic_id: "3318246086567523250_59042353222",
              profile_pic_url:
                "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfP_ozLRxIquMfrVuFJ1MP_CwqFycc2hoq8Xc9x89Tyx_g&oe=685A4097&_nc_sid=ee9879",
              transparency_product_enabled: false,
              username: "carsoncantcode",
              is_embeds_disabled: false,
              eligible_for_text_app_activation_badge: false,
            },
            image_versions2: {
              additional_candidates: {
                first_frame: {
                  height: 1136,
                  url: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/502608920_587032841104047_520039248454188749_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=UmnNszq3yrMQ7kNvwFrKy8f&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfPXJLoL0tbpHfbhYLn-UBI1wjXiWeybU6nGob9Db-fQLQ&oe=685A1308&_nc_sid=ee9879",
                  width: 640,
                },
                igtv_first_frame: {
                  height: 1136,
                  url: "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-15/502608920_587032841104047_520039248454188749_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=UmnNszq3yrMQ7kNvwFrKy8f&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfPXJLoL0tbpHfbhYLn-UBI1wjXiWeybU6nGob9Db-fQLQ&oe=685A1308&_nc_sid=ee9879",
                  width: 640,
                },
                smart_frame: null,
              },
              candidates: [
                {
                  height: 1136,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfM7Qh-4MOEJSG5Ml_l1YzF9CHN6QizTM5-4Xc3UZo-bxw&oe=685A1A4E&_nc_sid=ee9879",
                  width: 640,
                },
                {
                  height: 852,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=dst-jpg_e15_p480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfMH0FfCOLvjHWXozWcg5nVUIIQqD725E9WiRdffagJzDg&oe=685A1A4E&_nc_sid=ee9879",
                  width: 480,
                },
                {
                  height: 568,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=dst-jpg_e15_p320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfP4b_5NrGDpHQz3OsswCR7zpEe1TAGNEJD9ASd2rftGpQ&oe=685A1A4E&_nc_sid=ee9879",
                  width: 320,
                },
                {
                  height: 426,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=dst-jpg_e15_p240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfO5hSZvW4K8xN9QdTRMKQ_r4V6bSskd2bFcQTfCLgk6_A&oe=685A1A4E&_nc_sid=ee9879",
                  width: 240,
                },
                {
                  height: 1080,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOIfw4eK3gmQ8rB8XmU3AgCiDHwFyd4oi4o_VEuOBoWOg&oe=685A1A4E&_nc_sid=ee9879",
                  width: 1080,
                },
                {
                  height: 750,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOIfw4eK3gmQ8rB8XmU3AgCiDHwFyd4oi4o_VEuOBoWOg&oe=685A1A4E&_nc_sid=ee9879",
                  width: 750,
                },
                {
                  height: 640,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOIfw4eK3gmQ8rB8XmU3AgCiDHwFyd4oi4o_VEuOBoWOg&oe=685A1A4E&_nc_sid=ee9879",
                  width: 640,
                },
                {
                  height: 480,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOTYs1eVWY-1D99uOif7OnsPk_JrvhdRUDisddt-pKsHA&oe=685A1A4E&_nc_sid=ee9879",
                  width: 480,
                },
                {
                  height: 320,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfMU2WeI-pxOPotxE9zcRdtdOfeYLGItWHpY0nVdFK8Dpg&oe=685A1A4E&_nc_sid=ee9879",
                  width: 320,
                },
                {
                  height: 240,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOBIauJXOqA8tF8U1dr0eAOW9fA4i2VTCb_ThARlJDqhA&oe=685A1A4E&_nc_sid=ee9879",
                  width: 240,
                },
                {
                  height: 150,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/502710192_1957567931446141_1822523212661288021_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4Lm5mcmFtZV9jb3Zlcl9mcmFtZSJ9&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=ng-epM2kdRMQ7kNvwHHDPMi&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&ig_cache_key=MzY0NDAyODE0NDEyNzk1ODY4OQ%3D%3D.3-ccb7-5&oh=00_AfOxGLwfiqOJvGcTEdUhP3M-9OBpYkeHfefxkyBmp_ZEcA&oe=685A1A4E&_nc_sid=ee9879",
                  width: 150,
                },
              ],
              scrubber_spritesheet_info_candidates: {
                default: {
                  file_size_kb: 388,
                  max_thumbnails_per_sprite: 105,
                  rendered_width: 96,
                  sprite_height: 1246,
                  sprite_urls: [
                    "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-15/502708871_1436358334024784_3923116580658609450_n.jpg?_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=108&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=_rnw_74a7UEQ7kNvwGAMYFD&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfMZ8xKy_7T16FYamhGQYxtJkUm_Hypo3pCrDXPWzWTYdQ&oe=685A1A2A&_nc_sid=ee9879",
                  ],
                  sprite_width: 1500,
                  thumbnail_duration: 0.6866666666666666,
                  thumbnail_height: 178,
                  thumbnail_width: 100,
                  thumbnails_per_row: 15,
                  total_thumbnail_num_per_sprite: 105,
                  video_length: 72.1,
                },
              },
            },
            product_type: "clips",
            music_metadata: null,
            is_paid_partnership: false,
            video_sticker_locales: ["en", "es"],
            video_versions: [
              {
                bandwidth: null,
                height: 852,
                type: 101,
                url: "https://scontent-lga3-1.cdninstagram.com/o1/v/t16/f2/m86/AQMBOiKBGQDTEPcTzw51q2K7ixLiwkfCual2hfLfJ11K3C6bAOlgqWAEIP4284QXb_Uk-TXekJvIUeAfv--ZX6PWX0s1LbCaDn13iD0.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=111&vs=1201779154524089_749549050&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC84MzQ5RTk3QjExQ0JFNzI0MjZFNDg0ODhDOEIxQkY5NF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRFluN0IxZWprZHc0XzRFQUFYc3RUZkRKSWxIYnFfRUFBQUYVAgLIARIAKAAYABsAFQAAJsKsv6TxptA%2FFQIoAkMzLBdAUgZmZmZmZhgSZGFzaF9iYXNlbGluZV8xX3YxEQB1%2Fgdl5p0BAA%3D%3D&ccb=9-4&oh=00_AfMavpzRW6PSEKyPgrcVALJs6kfHRNeKjBw8wO82ayG4WA&oe=68562E52&_nc_sid=ee9879",
                width: 480,
              },
              {
                bandwidth: null,
                height: 852,
                type: 103,
                url: "https://scontent-lga3-1.cdninstagram.com/o1/v/t16/f2/m86/AQMBOiKBGQDTEPcTzw51q2K7ixLiwkfCual2hfLfJ11K3C6bAOlgqWAEIP4284QXb_Uk-TXekJvIUeAfv--ZX6PWX0s1LbCaDn13iD0.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=111&vs=1201779154524089_749549050&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC84MzQ5RTk3QjExQ0JFNzI0MjZFNDg0ODhDOEIxQkY5NF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRFluN0IxZWprZHc0XzRFQUFYc3RUZkRKSWxIYnFfRUFBQUYVAgLIARIAKAAYABsAFQAAJsKsv6TxptA%2FFQIoAkMzLBdAUgZmZmZmZhgSZGFzaF9iYXNlbGluZV8xX3YxEQB1%2Fgdl5p0BAA%3D%3D&ccb=9-4&oh=00_AfMavpzRW6PSEKyPgrcVALJs6kfHRNeKjBw8wO82ayG4WA&oe=68562E52&_nc_sid=ee9879",
                width: 480,
              },
              {
                bandwidth: null,
                height: 852,
                type: 102,
                url: "https://scontent-lga3-1.cdninstagram.com/o1/v/t16/f2/m86/AQMBOiKBGQDTEPcTzw51q2K7ixLiwkfCual2hfLfJ11K3C6bAOlgqWAEIP4284QXb_Uk-TXekJvIUeAfv--ZX6PWX0s1LbCaDn13iD0.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=111&vs=1201779154524089_749549050&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC84MzQ5RTk3QjExQ0JFNzI0MjZFNDg0ODhDOEIxQkY5NF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRFluN0IxZWprZHc0XzRFQUFYc3RUZkRKSWxIYnFfRUFBQUYVAgLIARIAKAAYABsAFQAAJsKsv6TxptA%2FFQIoAkMzLBdAUgZmZmZmZhgSZGFzaF9iYXNlbGluZV8xX3YxEQB1%2Fgdl5p0BAA%3D%3D&ccb=9-4&oh=00_AfMavpzRW6PSEKyPgrcVALJs6kfHRNeKjBw8wO82ayG4WA&oe=68562E52&_nc_sid=ee9879",
                width: 480,
              },
            ],
            video_duration: 72.1,
            has_audio: true,
            url: "https://www.instagram.com/p/DKSMEpKRd6h/",
          },
        ],
        next_max_id: "3639831059405682409_59042353222",
        num_results: 12,
        more_available: true,
        user: {
          pk: "59042353222",
          pk_id: "59042353222",
          full_name: "Carson Szeder",
          is_private: false,
          is_active_on_text_post_app: true,
          strong_id__: "59042353222",
          profile_grid_display_type: "default",
          id: "59042353222",
          username: "carsoncantcode",
          is_verified: true,
          profile_pic_id: "3318246086567523250_59042353222",
          profile_pic_url:
            "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/431903885_797859762202050_7017850157267325892_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QHiEom3hMdlCt1UvbqMoAi8AVMa_QCzMo8Z3JyyueN2RgZ46phuoYGRHEiGNrkRFOg&_nc_ohc=DtppWMlqRCcQ7kNvwEYrxi1&_nc_gid=Eb0J24h8KiM70eUrBpX9HQ&edm=ACWDqb8BAAAA&ccb=7-5&oh=00_AfP_ozLRxIquMfrVuFJ1MP_CwqFycc2hoq8Xc9x89Tyx_g&oe=685A4097&_nc_sid=ee9879",
        },
      },
      params: [
        {
          name: "handle",
          type: "string",
          required: true,
          description: "Instagram handle",
        },
        paginatedInstagramRegionParam,
        {
          name: "next_max_id",
          type: "string",
          required: false,
          description: "Pass next_max_id from the previous response for the next page.",
          fullDescription: "Cursor to get next page of results.",
        },
        {
          name: "require_play_counts",
          type: "boolean",
          required: false,
          default: false,
          placeholder: false,
          description: "Set true to require play_count on returned videos (0 is valid). Missing counts return an uncharged error. [Why counts can be missing](https://scrapecreators.com/blog/instagram-play-counts-missing).",
          fullDescription: "Only the literal query value 'true' enables this check. It requires play_count on each returned video post; a real 0 is valid. It does not require ig_play_count or view counts, or counts on photos. If a required play_count is missing or null, the request returns an error without charging credits instead of a paid partial success. With the default false, counts remain best-effort: usable posts are still billable even with missing play counts. Retrying does not guarantee that Instagram will return the missing counts. [Why counts can be missing](https://scrapecreators.com/blog/instagram-play-counts-missing).",
        },
        {
          name: "trim",
          type: "boolean",
          required: false,
          description: "Set to true for a trimmed response.",
          fullDescription: "Set to true to get a trimmed response",
          placeholder: false,
        },
      ],
    },
    {
      name: "User Tagged Posts",
      method: "GET",
      description: "Find public posts that tag an Instagram user in the media. Results are partial and may differ from Instagram’s Tagged tab.",
      fullDescription:
        "Finds up to 10 verified, search-indexed public posts per page where the user is tagged in the media. Caption mentions alone do not count. Image URLs are returned when available, but individual image sizes may be null. Results may be missing, older, or ordered differently than in Instagram's Tagged tab. Keep passing the returned cursor while has_more is true, even if a page is empty. Using an older Instagram cursor starts the indexed results from the beginning and may repeat posts you already saw.",
      path: "/v1/instagram/user/tagged-posts",
      paginationField: "cursor",
      params: [
        {
          name: "user_id",
          type: "string",
          required: true,
          description: "Numeric Instagram user ID.",
          placeholder: "325734299",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description: "Cursor returned by the previous response.",
          placeholder: "3953374600788032611",
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 999,
        posts: [
          {
            pk: "3953402310668919030",
            code: "DbdTnSdoSD2",
            media_type: 1,
            caption: {
              pk: "18139631029604360",
              text: "You get the best of both worlds ig",
            },
            comment_count: 0,
            like_count: 3,
            view_count: null,
            user: {
              pk: "13320148665",
              id: "13320148665",
              username: "oceanecosplay",
            },
            url: "https://www.instagram.com/p/DbdTnSdoSD2/",
          },
        ],
        cursor: "3953374600788032611",
        has_more: true,
      },
    },
    {
      name: "Reels",
      method: "GET",
      description:
        "Get public reels by user_id or handle. Pinned reels and captions are excluded. Play counts may be inaccurate and exclude Facebook views. Use Post for captions.",
      fullDescription:
        "Returns a paginated list of a user's public Instagram reels (short-form videos). Each reel includes its shortcode, play count, like count, comment count, video versions with download URLs, thumbnail image, owner info, and the published time in `items[].media.created_at` as an ISO 8601 UTC date. With `trim=true`, use `items[].created_at`. The original Unix timestamp remains available as `taken_at`. Note that reel captions are not returned by this endpoint. Play counts are Instagram-only views and exclude cross-posted Facebook views. Supports cursor-based pagination via max_id; providing a user_id instead of a handle yields faster responses." + "\n\n" + "Pinned reels are not included. Use the post detail endpoint to get reel captions. Play counts can sometimes be inaccurate.",
      path: "/v1/instagram/user/reels",
      paginationField: "max_id",
      sampleResponse: {
        items: [
          {
            media: {
              taken_at: 1736294201,
              created_at: "2025-01-07T23:56:41.000Z",
              pk: "3540614075954356349",
              id: "3540614075954356349_2700692569",
              fbid: "17882057793200056",
              device_timestamp: 1736293997172889,
              caption_is_edited: false,
              strong_id__: "3540614075954356349_2700692569",
              deleted_reason: 0,
              has_shared_to_fb: 0,
              has_delayed_metadata: false,
              mezql_token: "",
              share_count_disabled: false,
              is_visual_reply_commenter_notice_enabled: true,
              like_and_view_counts_disabled: false,
              is_post_live_clips_media: false,
              logging_info_token:
                "GCAyOWMyYzcxN2M3OTA0OTAzOWU1MDgyZDI4NGJjNzg1OAA=",
              comment_threading_enabled: true,
              is_unified_video: false,
              commerciality_status: "not_commercial",
              client_cache_key: "MzU0MDYxNDA3NTk1NDM1NjM0OQ==.3",
              integrity_review_decision: "pending",
              should_request_ads: false,
              is_reshare_of_text_post_app_media_in_ig: false,
              has_privately_liked: false,
              filter_type: 0,
              photo_of_you: false,
              can_see_insights_as_brand: false,
              media_type: 2,
              code: "DEiyb48AeB9",
              caption: null,
              sharing_friction_info: {
                bloks_app_url: null,
                should_have_sharing_friction: false,
                sharing_friction_payload: null,
              },
              timeline_pinned_user_ids: [],
              play_count: 3865,
              has_views_fetching: true,
              ig_play_count: 3865,
              creator_viewer_insights: [],
              display_uri:
                "https://scontent-lax3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e35_s1080x1080_sh0.08_tt6&_nc_ht=scontent-lax3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgG-nN-h&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYBVjKnLfj6FbgMHi2f8FKump8ei2-c3D6RAWOJI2xQnZQ&oe=6799BC5B&_nc_sid=c024bc",
              fb_user_tags: {
                in: [],
              },
              coauthor_producers: [],
              coauthor_producer_can_see_organic_insights: false,
              invited_coauthor_producers: [],
              is_in_profile_grid: false,
              profile_grid_control_enabled: false,
              media_cropping_info: {
                square_crop: {
                  crop_left: 0,
                  crop_right: 0,
                  crop_top: 0,
                  crop_bottom: 0,
                },
              },
              user: {
                fbid_v2: "17841402777077586",
                feed_post_reshare_disabled: false,
                full_name: "Adrian Horning",
                id: "2700692569",
                is_private: false,
                is_unpublished: false,
                pk: "2700692569",
                pk_id: "2700692569",
                show_account_transparency_details: true,
                strong_id__: "2700692569",
                third_party_downloads_enabled: 1,
                username: "adrianhorning",
                account_type: 2,
                account_badges: [],
                fan_club_info: {
                  autosave_to_exclusive_highlight: null,
                  connected_member_count: null,
                  fan_club_id: null,
                  fan_club_name: null,
                  has_created_ssc: null,
                  has_enough_subscribers_for_ssc: null,
                  is_fan_club_gifting_eligible: null,
                  is_fan_club_referral_eligible: null,
                  is_free_trial_eligible: null,
                  largest_public_bc_id: null,
                  subscriber_count: null,
                  fan_consideration_page_revamp_eligiblity: null,
                },
                has_anonymous_profile_picture: false,
                hd_profile_pic_url_info: {
                  height: 489,
                  url: "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYBG8td0Kd35JR05uHfsWWMdB21Gj07qUhdyddNC4YcXGw&oe=6799C629&_nc_sid=c024bc",
                  width: 489,
                },
                hd_profile_pic_versions: [
                  {
                    height: 320,
                    url: "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYA0_wMZahFUV0WBcMDfbdRHV4ZzCNeRnrkGVJ-zbWtInA&oe=6799C629&_nc_sid=c024bc",
                    width: 320,
                  },
                ],
                is_verified: true,
                profile_pic_id: "3311464805325669781_2700692569",
                profile_pic_url:
                  "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYANtK0UmsMelio8nVmuI09O4JUWvs4SV5OyZJNjfJSkzw&oe=6799C629&_nc_sid=c024bc",
                transparency_product_enabled: false,
                is_embeds_disabled: false,
              },
              owner: {
                fbid_v2: "17841402777077586",
                feed_post_reshare_disabled: false,
                full_name: "Adrian Horning",
                id: "2700692569",
                is_private: false,
                is_unpublished: false,
                pk: "2700692569",
                pk_id: "2700692569",
                show_account_transparency_details: true,
                strong_id__: "2700692569",
                third_party_downloads_enabled: 1,
                username: "adrianhorning",
                account_type: 2,
                account_badges: [],
                hd_profile_pic_url_info: {
                  height: 489,
                  url: "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYBG8td0Kd35JR05uHfsWWMdB21Gj07qUhdyddNC4YcXGw&oe=6799C629&_nc_sid=c024bc",
                  width: 489,
                },
                hd_profile_pic_versions: [
                  {
                    height: 320,
                    url: "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYA0_wMZahFUV0WBcMDfbdRHV4ZzCNeRnrkGVJ-zbWtInA&oe=6799C629&_nc_sid=c024bc",
                    width: 320,
                  },
                ],
                is_verified: true,
                profile_pic_id: "3311464805325669781_2700692569",
                profile_pic_url:
                  "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYANtK0UmsMelio8nVmuI09O4JUWvs4SV5OyZJNjfJSkzw&oe=6799C629&_nc_sid=c024bc",
                transparency_product_enabled: false,
                is_embeds_disabled: false,
              },
              image_versions2: {
                candidates: [
                  {
                    width: 1125,
                    height: 2000,
                    url: "https://scontent-lax3-2.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lax3-2.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgG-nN-h&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYBxcDzFKbIZPvA8SLTNgKZRthWdEJCs9B4VLLTkOvDaeA&oe=6799BC5B&_nc_sid=c024bc",
                  },
                ],
                additional_candidates: {
                  igtv_first_frame: {
                    width: 640,
                    height: 1136,
                    url: "https://scontent-lax3-2.cdninstagram.com/v/t51.2885-15/472156041_1981499425697076_8811503594595218675_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lax3-2.cdninstagram.com&_nc_cat=100&_nc_ohc=87-uLKHZ5j8Q7kNvgEL86fS&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYDchfybdMfn4w90vTEtay6rliLvIDQOmAqbxlo5XqUSLw&oe=6799D877&_nc_sid=c024bc",
                  },
                  first_frame: {
                    width: 640,
                    height: 1136,
                    url: "https://scontent-lax3-2.cdninstagram.com/v/t51.2885-15/472156041_1981499425697076_8811503594595218675_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lax3-2.cdninstagram.com&_nc_cat=100&_nc_ohc=87-uLKHZ5j8Q7kNvgEL86fS&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYDchfybdMfn4w90vTEtay6rliLvIDQOmAqbxlo5XqUSLw&oe=6799D877&_nc_sid=c024bc",
                  },
                  smart_frame: null,
                },
              },
              original_width: 720,
              original_height: 1280,
              is_artist_pick: false,
              enable_media_notes_production: false,
              product_type: "clips",
              is_paid_partnership: false,
              music_metadata: null,
              organic_tracking_token:
                "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiMDBhNzRlZjM0MTQ3NGRjNmIzZmI0M2FhYThkOTk5YzczNTQwNjE0MDc1OTU0MzU2MzQ5In0sInNpZ25hdHVyZSI6IiJ9",
              is_third_party_downloads_eligible: true,
              ig_media_sharing_disabled: false,
              are_remixes_crosspostable: true,
              boost_unavailable_identifier: null,
              boost_unavailable_reason: null,
              boost_unavailable_reason_v2: [],
              subscribe_cta_visible: false,
              is_cutout_sticker_allowed: false,
              gen_ai_detection_method: {
                detection_method: "NONE",
              },
              fb_aggregated_like_count: 0,
              fb_aggregated_comment_count: 0,
              has_high_risk_gen_ai_inform_treatment: false,
              open_carousel_show_follow_button: false,
              is_tagged_media_shared_to_viewer_profile_grid: false,
              should_show_author_pog_for_tagged_media_shared_to_profile_grid: false,
              is_eligible_for_media_note_recs_nux: false,
              is_social_ufi_disabled: false,
              is_eligible_for_meta_ai_share: true,
              meta_ai_suggested_prompts: [],
              can_reply: false,
              is_eligible_content_for_post_roll_ad: false,
              can_view_more_preview_comments: false,
              preview_comments: [],
              comment_count: 12,
              hide_view_all_comment_entrypoint: false,
              is_comments_gif_composer_enabled: true,
              comment_inform_treatment: {
                action_type: null,
                should_have_inform_treatment: false,
                text: "",
                url: null,
              },
              has_liked: false,
              like_count: 126,
              video_sticker_locales: [],
              is_dash_eligible: 1,
              number_of_qualities: 2,
              video_versions: [
                {
                  height: 853,
                  type: 101,
                  url: "https://scontent-lax3-1.cdninstagram.com/o1/v/t16/f2/m86/AQNnK3RhLzpoAq5frHQ4tr0ukvsmz9S1vMh3hrsKqknkqn_5rSMJJ-G4d3m5qQeXaiijzhoXcTJOsWeicR9U11hqAe2aiGLrVgnsq7w.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=1270788217346509_2913271887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNTQzRTMyRUZFQTAwNDU0NUNFNTkwNThEQzJDM0U4NF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dGWTFCaHowdGl1RTIyd0ZBQWVEemNJUFpBQlVicV9FQUFBRhUCAsgBACgAGAAbABUAACaagsiP%2BMePQBUCKAJDMywXQFMt41P3ztkYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYB4gZagLKrlCAo6WLS3oiRVr_p1fsq008W2I7GZ80uL-g&oe=6795C6C3&_nc_sid=c024bc",
                  width: 480,
                },
              ],
              video_duration: 76.783,
              has_audio: true,
              clips_tab_pinned_user_ids: [],
              clips_metadata: {
                breaking_content_info: null,
                breaking_creator_info: null,
                clips_creation_entry_point: "clips",
                featured_label: null,
                is_public_chat_welcome_video: false,
                is_shared_to_fb: false,
                professional_clips_upsell_type: 0,
                reels_on_the_rise_info: null,
                show_tips: null,
                achievements_info: {
                  num_earned_achievements: null,
                  show_achievements: false,
                },
                additional_audio_info: {
                  additional_audio_username: null,
                  audio_reattribution_info: {
                    should_allow_restore: false,
                  },
                },
                asset_recommendation_info: null,
                audio_ranking_info: {
                  best_audio_cluster_id: "625582050157081",
                },
                audio_type: "original_sounds",
                branded_content_tag_info: {
                  can_add_tag: false,
                },
                challenge_info: null,
                content_appreciation_info: {
                  enabled: false,
                  entry_point_container: null,
                },
                contextual_highlight_info: null,
                cutout_sticker_info: [],
                disable_use_in_clips_client_cache: false,
                external_media_info: null,
                is_fan_club_promo_video: null,
                merchandising_pill_info: null,
                music_canonical_id: "18479048437008963",
                music_info: null,
                nux_info: null,
                original_sound_info: {
                  allow_creator_to_rename: true,
                  audio_asset_id: "577003721993612",
                  attributed_custom_audio_asset_id: null,
                  can_remix_be_shared_to_fb: false,
                  can_remix_be_shared_to_fb_expansion: false,
                  duration_in_ms: 76787,
                  formatted_clips_media_count: null,
                  hide_remixing: true,
                  ig_artist: {
                    pk: "2700692569",
                    pk_id: "2700692569",
                    id: "2700692569",
                    username: "adrianhorning",
                    full_name: "Adrian Horning",
                    is_private: false,
                    strong_id__: "2700692569",
                    is_verified: true,
                    profile_pic_id: "3311464805325669781_2700692569",
                    profile_pic_url:
                      "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgG7oiL_&_nc_gid=00a74ef341474dc6b3fb43aaa8d999c7&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYANtK0UmsMelio8nVmuI09O4JUWvs4SV5OyZJNjfJSkzw&oe=6799C629&_nc_sid=c024bc",
                  },
                  is_audio_automatically_attributed: false,
                  is_eligible_for_audio_effects: true,
                  is_eligible_for_vinyl_sticker: true,
                  is_explicit: false,
                  is_original_audio_download_eligible: true,
                  is_reuse_disabled: false,
                  is_xpost_from_fb: false,
                  music_canonical_id: null,
                  oa_owner_is_music_artist: false,
                  original_audio_subtype: "default",
                  original_audio_title: "Original audio",
                  original_media_id: "3540614075954356349",
                  progressive_download_url:
                    "https://video-lax3-2.xx.fbcdn.net/o1/v/t2/f2/m69/AQM4IzTRTVpR8iFIGv-wnFY-NC5gPQf81LkCtmoHTtVrx-CYak-A4bB_fOVFtBskwKUlhqldbtkvi19cPNLRtZam.mp4?strext=1&_nc_cat=107&_nc_sid=8bf8fe&_nc_ht=video-lax3-2.xx.fbcdn.net&_nc_ohc=MrJokVJnELQQ7kNvgHeQG0C&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5BVURJT19PTkxZLi5DMy4wLnByb2dyZXNzaXZlX2F1ZGlvIiwieHB2X2Fzc2V0X2lkIjoxMTQxNjI4NDgzNDkzNzExLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=9-4&_nc_zt=28&oh=00_AYBM2-pjqCJbv4aBdOjJNXyzRnpkor9yT5t8j-6Y2-T7kw&oe=6799C35A",
                  should_mute_audio: false,
                  time_created: 1736294204,
                  trend_rank: null,
                  previous_trend_rank: null,
                  overlap_duration_in_ms: null,
                  audio_asset_start_time_in_ms: null,
                  audio_filter_infos: [],
                  audio_parts: [],
                  audio_parts_by_filter: [],
                  consumption_info: {
                    display_media_id: null,
                    is_bookmarked: false,
                    is_trending_in_clips: false,
                    should_mute_audio_reason: "",
                    should_mute_audio_reason_type: null,
                  },
                  xpost_fb_creator_info: null,
                  fb_downstream_use_xpost_metadata: null,
                },
                originality_info: null,
                reusable_text_attribute_string:
                  "Rebuilt my app with AI and it looks amazing 😍",
                shopping_info: null,
                show_achievements: false,
                template_info: null,
                viewer_interaction_settings: null,
              },
              can_viewer_save: true,
              can_viewer_reshare: true,
              shop_routing_user_id: null,
              is_organic_product_tagging_eligible: false,
              igbio_product: null,
              product_suggestions: [],
              commerce_integrity_review_decision: "",
              view_state_item_type: 128,
              is_reuse_allowed: false,
              has_more_comments: true,
              max_num_visible_preview_comments: 2,
              explore_hide_comments: false,
              is_open_to_public_submission: false,
              url: "https://www.instagram.com/reel/DEiyb48AeB9",
            },
          },
        ],
        paging_info: {
          max_id:
            "QVFCMmhBOFROQXFVbVJGSXR0WUpSNzdSd2FRT0Q3OXR4b2xVbmJNcGtpQXloUUVLRWFHV2dPUTVhcHJ0Yjc4ZG02bUlGY0lWRjFVLXJ4QWFhU0JKemwwQw==",
          more_available: true,
        },
        status: "ok",
      },
      trimmedResponse: {
        items: [
          {
            id: "3641924023820356866_21393171",
            code: "DKKtpqaxg0C",
            taken_at: 1748371310,
            created_at: "2025-05-27T18:41:50.000Z",
            caption: {
              bit_flags: 0,
              created_at: 1748371312,
              created_at_utc: 1748371312,
              did_report_as_spam: false,
              is_ranked_comment: false,
              pk: "18079986955772842",
              share_enabled: false,
              content_type: "comment",
              media_id: "3641924023820356866",
              status: "Active",
              type: 1,
              user_id: "21393171",
              strong_id__: "18079986955772842",
              text: "Summer brings out all the girlies, soda, and global warming!!!🤗☀️\n\n#states #utah #idaho #california #oregon #newyork #minnesota #arizona #alaska #girlies #jane #janeinsane #eastcoast #westcoast #drama",
              user: {
                pk: "21393171",
                pk_id: "21393171",
                id: "21393171",
                full_name: "Jane Williamson",
                is_private: false,
                is_unpublished: false,
                strong_id__: "21393171",
                fbid_v2: "17841400515130334",
                username: "jane",
                is_verified: true,
                profile_pic_id: "3583980709961915639_21393171",
                profile_pic_url:
                  "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfNtjn382KDVjtIjCSaHRLBv-5axcS6DArSz3ceqiChSQw&oe=685A6928&_nc_sid=c024bc",
              },
              is_covered: false,
              private_reply_status: 0,
            },
            play_count: 1685367,
            ig_play_count: 1685367,
            comment_count: 1096,
            like_count: 71768,
            display_uri:
              "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=c0.469.1206.1206a_dst-jpg_e35_s1080x1080_sh0.08_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOZBf0XzICMS0v3EFHyXXbDmGCSkBBSD7yGH4KXyIlC3A&oe=685A3C9E&_nc_sid=c024bc",
            user: {
              fbid_v2: "17841400515130334",
              feed_post_reshare_disabled: false,
              full_name: "Jane Williamson",
              id: "21393171",
              is_private: false,
              is_unpublished: false,
              pk: "21393171",
              pk_id: "21393171",
              show_account_transparency_details: true,
              strong_id__: "21393171",
              third_party_downloads_enabled: 2,
              account_type: 3,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 1024,
                url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMxQOnDe9llEUmo1gBn1-P5uo-mPtoJ4lTyy_GhgpgIkg&oe=685A6928&_nc_sid=c024bc",
                width: 1024,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOxDHstKKV5WkD6-9aKBxJ0mTttI5R3bZ26ZQn9Mg84Og&oe=685A6928&_nc_sid=c024bc",
                  width: 320,
                },
                {
                  height: 640,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMm6wFJ8iaKtxDkJv6mqga1yU07ClTTE8r_JpdT0MJ8Xw&oe=685A6928&_nc_sid=c024bc",
                  width: 640,
                },
              ],
              is_verified: true,
              profile_pic_id: "3583980709961915639_21393171",
              profile_pic_url:
                "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfNtjn382KDVjtIjCSaHRLBv-5axcS6DArSz3ceqiChSQw&oe=685A6928&_nc_sid=c024bc",
              transparency_product_enabled: false,
              username: "jane",
              is_embeds_disabled: false,
              eligible_for_text_app_activation_badge: false,
            },
            owner: {
              fbid_v2: "17841400515130334",
              feed_post_reshare_disabled: false,
              full_name: "Jane Williamson",
              id: "21393171",
              is_private: false,
              is_unpublished: false,
              pk: "21393171",
              pk_id: "21393171",
              show_account_transparency_details: true,
              strong_id__: "21393171",
              third_party_downloads_enabled: 2,
              account_type: 3,
              account_badges: [],
              fan_club_info: {
                autosave_to_exclusive_highlight: null,
                connected_member_count: null,
                fan_club_id: null,
                fan_club_name: null,
                has_created_ssc: null,
                has_enough_subscribers_for_ssc: null,
                is_fan_club_gifting_eligible: null,
                is_fan_club_referral_eligible: null,
                is_free_trial_eligible: null,
                largest_public_bc_id: null,
                subscriber_count: null,
                fan_consideration_page_revamp_eligiblity: null,
              },
              has_anonymous_profile_picture: false,
              hd_profile_pic_url_info: {
                height: 1024,
                url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMxQOnDe9llEUmo1gBn1-P5uo-mPtoJ4lTyy_GhgpgIkg&oe=685A6928&_nc_sid=c024bc",
                width: 1024,
              },
              hd_profile_pic_versions: [
                {
                  height: 320,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOxDHstKKV5WkD6-9aKBxJ0mTttI5R3bZ26ZQn9Mg84Og&oe=685A6928&_nc_sid=c024bc",
                  width: 320,
                },
                {
                  height: 640,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMm6wFJ8iaKtxDkJv6mqga1yU07ClTTE8r_JpdT0MJ8Xw&oe=685A6928&_nc_sid=c024bc",
                  width: 640,
                },
              ],
              is_verified: true,
              profile_pic_id: "3583980709961915639_21393171",
              profile_pic_url:
                "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=UOwY1iuLY14Q7kNvwF6T6a4&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfNtjn382KDVjtIjCSaHRLBv-5axcS6DArSz3ceqiChSQw&oe=685A6928&_nc_sid=c024bc",
              transparency_product_enabled: false,
              username: "jane",
              is_embeds_disabled: false,
              eligible_for_text_app_activation_badge: false,
            },
            image_versions2: {
              additional_candidates: {
                first_frame: {
                  height: 1136,
                  url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-15/501249811_1047509020812730_1368766689877144056_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=33QsVTbubdAQ7kNvwG_XAXp&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOPIDhcaTvUglakLpfaFwY0VG7z_Q7Ua0cIZFWseBY6Iw&oe=685A6296&_nc_sid=c024bc",
                  width: 640,
                },
                igtv_first_frame: {
                  height: 1136,
                  url: "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-15/501249811_1047509020812730_1368766689877144056_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=33QsVTbubdAQ7kNvwG_XAXp&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOPIDhcaTvUglakLpfaFwY0VG7z_Q7Ua0cIZFWseBY6Iw&oe=685A6296&_nc_sid=c024bc",
                  width: 640,
                },
                smart_frame: {
                  height: 1920,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t15.5256-10/502085875_1788049852055333_7728247084856383096_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMDgweDE5MjAuc2RyLmY1MjU2LnN0YXRpY19zbWFydF90aHVtYm5haWxzOjpBTUxfTUxQX0hBTkRDUkFGVF9BTkRfWFJBWV9BRFNfQ1RSX0RJVkVSU0UifQ&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=jVe4YhB4hhcQ7kNvwHLLFGj&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIAAAAA&ccb=7-5&oh=00_AfPE2w7ZHuMdj6JkHfdN0ThY-Qfyhb8JZSwgO0jy3vknFw&oe=685A5983&_nc_sid=c024bc",
                  width: 1080,
                },
              },
              candidates: [
                {
                  height: 2144,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfOJFvfFxIS1SYZ5aZH9EoStYPO1y4sVrL_f18BDcI4gIA&oe=685A3C9E&_nc_sid=c024bc",
                  width: 1206,
                },
                {
                  height: 1920,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfNzz6GqRHLIrhprpL6nDMY6Du2DzxYkfEbzQ43hOuOI8w&oe=685A3C9E&_nc_sid=c024bc",
                  width: 1080,
                },
                {
                  height: 1280,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e35_p720x720_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfOxoWlgA1Bmu1-_DzMQkdLt9U0Olv3hoNywSEBWRo-5RA&oe=685A3C9E&_nc_sid=c024bc",
                  width: 720,
                },
                {
                  height: 1138,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfNvByT1DY3dh1yqNEZ85nFT7P7sTEspvtQ5biP1pTSEvA&oe=685A3C9E&_nc_sid=c024bc",
                  width: 640,
                },
                {
                  height: 853,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e15_p480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfP3zZYaAyTbw0oIu00tqc12T4ZTNIEcsrMVfCv7ezukJA&oe=685A3C9E&_nc_sid=c024bc",
                  width: 480,
                },
                {
                  height: 569,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e15_p320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfP_9JOkOwpYcZGR5BuNQL0jZIMxx8Ahs3SgSfCCuzWABA&oe=685A3C9E&_nc_sid=c024bc",
                  width: 320,
                },
                {
                  height: 427,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e15_p240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfMwoXAkAubIFZs3MKZFgfsXa8V5rrFO2Gp_NItsvSmAHQ&oe=685A3C9E&_nc_sid=c024bc",
                  width: 240,
                },
                {
                  height: 267,
                  url: "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501064973_18499642795017172_3156358348692457402_n.jpg?stp=dst-jpg_e15_p150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=nqrFLRdKJkgQ7kNvwFsYpnt&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY0MTkyNDAyMzgyMDM1Njg2NjE4NDk5NjQyNzkyMDE3MTcy.3-ccb7-5&oh=00_AfOnzKANOqFaALvg5PE-bFFISOWUWOtXPwhq01W62btZJw&oe=685A3C9E&_nc_sid=c024bc",
                  width: 150,
                },
              ],
              scrubber_spritesheet_info_candidates: {
                default: {
                  file_size_kb: 467,
                  max_thumbnails_per_sprite: 105,
                  rendered_width: 96,
                  sprite_height: 1246,
                  sprite_urls: [
                    "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/501930551_1739874873569815_2195383679016609522_n.jpg?_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QHH_AuDym1_h_Gt35CeYD9UUv5wiBJykWgz0pzbdkl_7HVH1k09gFjEGZGaaanoHrw&_nc_ohc=WQsolWkGTbEQ7kNvwGnCcen&_nc_gid=26ktQKWC9pWQuqHYOHHLSQ&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfPA-bQmtGEM1tlWBC9ycNBKmLQXZ8HhuCQqTxZcKAwTNg&oe=685A34DF&_nc_sid=c024bc",
                  ],
                  sprite_width: 1500,
                  thumbnail_duration: 0.8703142857142857,
                  thumbnail_height: 178,
                  thumbnail_width: 100,
                  thumbnails_per_row: 15,
                  total_thumbnail_num_per_sprite: 105,
                  video_length: 91.383,
                },
              },
            },
            url: "https://www.instagram.com/reel/DKKtpqaxg0C/",
          },
        ],
        max_id:
          "QVFEWFlDdGNOamdwbVdNM2pLY1NJRndSZ2tCbWp6WDV0TWxaYl9WNVktZU1BTUxWMlg1c2JFenNDanJVZ2NudWFjR28zRG93a3ByTExXaHJMbTA0aVJBZg==",
      },
      responseFields: [
        {
          "path": "items[0].media.play_count",
          "description": "This is views for the reel."
        },
        {
          "path": "items[0].media.video_versions[0].url",
          "description": "The URL of the video"
        },
        {
          "path": "items[0].media.boost_unavailable_reason",
          "description": "Why Instagram considers this reel ineligible for boosting, not whether an ad is running. Null means no reason was returned; it does not mean the reel is not promoted."
        }
      ],
      params: [
        {
          name: "user_id",
          type: "string",
          required: false,
          description:
            "Numeric Instagram user ID; faster than using a handle.",
          fullDescription: "Instagram user id. Use this for faster response times.",
          placeholder: "21393171",
        },
        {
          name: "handle",
          type: "string",
          required: false,
          description:
            "Instagram handle; use user_id for faster responses.",
          fullDescription: "Instagram handle. Use user_id for faster response times.",
          placeholder: "jane",
        },
        paginatedInstagramRegionParam,
        {
          name: "max_id",
          type: "string",
          required: false,
          description:
            "Pass max_id from the previous response for the next page.",
          fullDescription: "Max id to get more reels. Get 'max_id' from previous response.",
          placeholder: "QVFCVzNnS2lI...==",
        },
        {
          name: "require_play_counts",
          type: "boolean",
          required: false,
          default: false,
          placeholder: false,
          description: "Require play_count on returned reels; 0 is valid. Missing counts return an uncharged error. [Why counts can be missing](https://scrapecreators.com/blog/instagram-play-counts-missing).",
          fullDescription: "Only the literal query value 'true' enables this check. It requires a numeric, nonnegative play_count on every returned Reel, in both full responses (items[].media.play_count) and trim=true responses (items[].play_count); a real 0 is valid. A missing, null, nonnumeric or negative play_count returns HTTP 503 without charging credits instead of a paid partial success. It does not require ig_play_count or view counts. With the default false, counts remain best-effort: usable reels are still billable even with missing play counts. This checks presence and numeric validity; it does not guarantee count accuracy or agreement with Instagram Insights. Retrying does not guarantee that Instagram will return the missing counts. [Why counts can be missing](https://scrapecreators.com/blog/instagram-play-counts-missing).",
        },
        {
          name: "trim",
          type: "boolean",
          required: false,
          description:
            "Set to true for a trimmed response.",
          fullDescription: "Set to true for a trimmed down version of the response",
          placeholder: "false",
        },
      ],
    },
    {
      name: "Post/Reel Info",
      method: "GET",
      description:
        "Get public post or reel details. Play counts may be inaccurate and exclude Facebook views. `is_paid_partnership` is null when it cannot be verified.",
      fullDescription:
        "Fetches detailed metadata for a single Instagram post or reel by shortcode or URL. Returns caption text, like count, comment count, video URL, video play count, video duration, display images, owner info, tagged users, carousel sidecar children when applicable, and the published time in `data.xdt_shortcode_media.created_at` as an ISO 8601 UTC date. The original Unix timestamp remains available in `data.xdt_shortcode_media.taken_at_timestamp`. Play counts are Instagram-only views and exclude cross-posted Facebook views. comment_count is Instagram’s public media count. The legacy edge_media_to_parent_comment.count is not a separate top-level total. Neither field is guaranteed to match User Posts or the Instagram Graph API. Set `include_play_count=false` to omit the play count and skip its additional fetch for a faster response." + "\n\n" + "Play counts can sometimes be inaccurate. `is_paid_partnership` is true or false when verified, or null if unavailable or its lookup fails. It is a paid-partnership disclosure, not proof that a post is currently running as an ad.",
      path: "/v1/instagram/post",
      responseFields: [
        {
          "path": "data.xdt_shortcode_media.video_url",
          "description": "If the post is video, this is the URL of the video"
        },
        {
          "path": "data.xdt_shortcode_media.video_play_count",
          "description": "Views (only for reels)"
        },
        {
          "path": "data.xdt_shortcode_media.edge_media_preview_like.count",
          "description": "Likes"
        },
        {
          "path": "data.xdt_shortcode_media.edge_media_to_parent_comment",
          "description": "Comments"
        },
        {
          "path": "data.xdt_shortcode_media.edge_sidecar_to_children",
          "description": "If there is an image carousel, these will be the images"
        }
      ],
      sampleResponse: {
        data: {
          xdt_shortcode_media: {
            __typename: "XDTGraphVideo",
            __isXDTGraphMediaInterface: "XDTGraphVideo",
            id: "3565077699422862188",
            shortcode: "DF5s0duxDts",
            thumbnail_src:
              "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-15/477122965_649465970874204_1961845900289272695_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=zQmw22ytC2gQ7kNvgFVFX4H&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYDjwvXDRPcIn3XKsgrcRgXX-k4eeAAbk1_3QF4pnq5kBw&oe=67B1F4C6&_nc_sid=d885a2",
            dimensions: { height: 1136, width: 640 },
            gating_info: null,
            fact_check_overall_rating: null,
            fact_check_information: null,
            sensitivity_friction_info: null,
            sharing_friction_info: {
              should_have_sharing_friction: false,
              bloks_app_url: null,
            },
            media_overlay_info: null,
            media_preview:
              "ABgqlppqxtFVpzhse1QUNJoqPNFAE4uyx4Xr3zTXckYx9easLaKnTP8A+ustt4OMfN0J9f8APp2oaGiZZlJxgg0VUZJISC6kAck//X6UUAdD3zTDCrHd+OKenQf59acOg/CtLEXFOO9FIaKYH//Z",
            display_url:
              "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-15/477122965_649465970874204_1961845900289272695_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=zQmw22ytC2gQ7kNvgFVFX4H&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYAxoU1w8axVPKICMRqdMtj8Taft6eMMJcRz32omIjVxDA&oe=67B1F4C6&_nc_sid=d885a2",
            display_resources: [
              {
                src: "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-15/477122965_649465970874204_1961845900289272695_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=zQmw22ytC2gQ7kNvgFVFX4H&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYAxoU1w8axVPKICMRqdMtj8Taft6eMMJcRz32omIjVxDA&oe=67B1F4C6&_nc_sid=d885a2",
                config_width: 640,
                config_height: 1136,
              },
              {
                src: "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-15/477122965_649465970874204_1961845900289272695_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=zQmw22ytC2gQ7kNvgFVFX4H&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYAxoU1w8axVPKICMRqdMtj8Taft6eMMJcRz32omIjVxDA&oe=67B1F4C6&_nc_sid=d885a2",
                config_width: 750,
                config_height: 1331,
              },
              {
                src: "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-15/477122965_649465970874204_1961845900289272695_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=zQmw22ytC2gQ7kNvgFVFX4H&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYAxoU1w8axVPKICMRqdMtj8Taft6eMMJcRz32omIjVxDA&oe=67B1F4C6&_nc_sid=d885a2",
                config_width: 1080,
                config_height: 1917,
              },
            ],
            accessibility_caption: null,
            has_audio: true,
            video_url:
              "https://scontent-sea1-1.cdninstagram.com/o1/v/t16/f2/m86/AQP4IJauokcKbsjCuiS19oS9j8TnwkIWzB7RHC-iVt_BNYllkpvxQEiX4tIzXprdJEJ2ML_jx2fLMQUMP_0RmoUFwg7DEtCgRXpVRTo.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=593530940236492_4206875558&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9BMjRBOUFBQzE4RURCODhFNURFREQ3ODJGRkQ5RkJBMF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dPcTFaaHlFdlhmLTF2RUdBTnRNT0Z5Q2lOcGFicV9FQUFBRhUCAsgBACgAGAAbABUAACa6kM3OoZ2SQBUCKAJDMywXQFHGZmZmZmYYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&_nc_rid=4cac869512&ccb=9-4&oh=00_AYCLLihbo33jZKbkdW5YjTS9E66e3A8Kbh6AZt9cyWANOA&oe=67ADEC40&_nc_sid=d885a2",
            video_view_count: 1639,
            video_play_count: 4651,
            encoding_status: null,
            is_published: true,
            product_type: "clips",
            title: "",
            video_duration: 71.1,
            clips_music_attribution_info: {
              artist_name: "adrianhorning",
              song_name: "Original audio",
              uses_original_audio: true,
              should_mute_audio: false,
              should_mute_audio_reason: "",
              audio_id: "1306404793971715",
            },
            is_video: true,
            tracking_token:
              "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiNGNhYzg0NjczNGM3NDJhOGFkMDQwNjc1ZTAyMDU1YTEzNTY1MDc3Njk5NDIyODYyMTg4In0sInNpZ25hdHVyZSI6IiJ9",
            upcoming_event: null,
            edge_media_to_tagged_user: { edges: [] },
            owner: {
              id: "2700692569",
              username: "adrianhorning",
              is_verified: true,
              profile_pic_url:
                "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=rycDB4oz6_gQ7kNvgEuoNwO&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYBNWww8LoZAjXN2kKo1QVhjSx_TT5XbWO16jfRg-oV66w&oe=67B1F1A9&_nc_sid=d885a2",
              blocked_by_viewer: false,
              restricted_by_viewer: null,
              followed_by_viewer: false,
              full_name: "Adrian Horning",
              has_blocked_viewer: false,
              is_embeds_disabled: false,
              is_private: false,
              is_unpublished: false,
              requested_by_viewer: false,
              pass_tiering_recommendation: true,
              edge_owner_to_timeline_media: { count: 72 },
              edge_followed_by: { count: 25139 },
            },
            edge_media_to_caption: {
              edges: [
                {
                  node: {
                    created_at: "1739210436",
                    text: "I built my own gumroad in 24 hours with AI",
                    id: "17957841497904836",
                  },
                },
              ],
            },
            can_see_insights_as_brand: false,
            caption_is_edited: false,
            has_ranked_comments: false,
            like_and_view_counts_disabled: false,
            edge_media_to_parent_comment: {
              count: 17,
              page_info: {
                has_next_page: true,
                end_cursor:
                  '{"server_cursor": "QVFDV1ZtblRoZkNkdnhsdEZTVnhoajJfbXNnYXMwTV9SNHBOQVRrczJsUkVYNUJfa25IdUZmdmo1a0JKYklBYUR3ZEpsXzdfY2ZiUmhJeUliMDlvazVOWg==", "is_server_cursor_inverse": true}',
              },
              edges: [
                {
                  node: {
                    id: "18063179545902021",
                    text: "🔥",
                    created_at: 1739307412,
                    did_report_as_spam: false,
                    owner: {
                      id: "61973745595",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-19/474798440_440451159035533_6502503228258065643_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=XEL7IswpkQcQ7kNvgEZ07XQ&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYBT8mlDM3cocpUMctldRdgDkZ6R_0_29V4YPWFpWP_XTA&oe=67B1F48C&_nc_sid=d885a2",
                      username: "helioslabsofficial",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: { count: 1 },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: { has_next_page: false, end_cursor: null },
                      edges: [],
                    },
                  },
                },
              ],
            },
            edge_media_to_hoisted_comment: { edges: [] },
            edge_media_preview_comment: {
              count: 17,
              edges: [
                {
                  node: {
                    id: "18063179545902021",
                    text: "🔥",
                    created_at: 1739307412,
                    did_report_as_spam: false,
                    owner: {
                      id: "61973745595",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-sea1-1.cdninstagram.com/v/t51.2885-19/474798440_440451159035533_6502503228258065643_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-sea1-1.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2AE17OPWRx7JVrhsmMh75NYbzf6Ab61-ZzNjlOzbTF3BbgU3is19p1nt65t2Jeo-kU0&_nc_ohc=XEL7IswpkQcQ7kNvgEZ07XQ&_nc_gid=4cac846734c742a8ad040675e02055a1&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AYBT8mlDM3cocpUMctldRdgDkZ6R_0_29V4YPWFpWP_XTA&oe=67B1F48C&_nc_sid=d885a2",
                      username: "helioslabsofficial",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: { count: 1 },
                    is_restricted_pending: false,
                  },
                },
              ],
            },
            comments_disabled: false,
            commenting_disabled_for_viewer: false,
            created_at: "2025-02-10T18:00:35.000Z",
            taken_at_timestamp: 1739210435,
            edge_media_preview_like: { count: 153, edges: [] },
            edge_media_to_sponsor_user: { edges: [] },
            is_affiliate: false,
            is_paid_partnership: false,
            location: null,
            nft_asset_info: null,
            viewer_has_liked: false,
            viewer_has_saved: false,
            viewer_has_saved_to_collection: false,
            viewer_in_photo_of_you: false,
            viewer_can_reshare: true,
            is_ad: false,
            edge_web_media_to_related_media: { edges: [] },
            coauthor_producers: [],
            pinned_for_users: [],
          },
        },
        extensions: { is_final: true },
        status: "ok",
      },
      trimmedResponse: {
        data: {
          xdt_shortcode_media: {
            id: "3657869083548472514",
            shortcode: "DLDXI0fylTC",
            __typename: "XDTGraphVideo",
            thumbnail_src:
              "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-15/509601086_18503874985017172_8563682873145552176_n.jpg?stp=c0.469.1206.1206a_dst-jpg_e35_s640x640_sh0.08_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=3V4jFXtydQsQ7kNvwHQ3Qp8&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfOjs7er3gUbnHBBBBsi_iqeOOKHtqNfw1AFLrOYfXTVDQ&oe=685A2AED&_nc_sid=d885a2",
            display_url:
              "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-15/509601086_18503874985017172_8563682873145552176_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=3V4jFXtydQsQ7kNvwHQ3Qp8&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfO_siFFGU1ggTsVsukqx_uxf69WPySR5tDouIn7xN604A&oe=685A2AED&_nc_sid=d885a2",
            video_url:
              "https://scontent-iad3-2.cdninstagram.com/o1/v/t16/f2/m86/AQPIiBLJBqG6YM9FzeabZmQkGTo94LpWkFoXGZJKZzy1TmBaeQneYOCvLLIE9oatPQwWEFvodXRGHTKQmyBOxJfo3UbjavdoyajuoZA.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=103&vs=1061284792789338_358197508&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC84NTQxMUYyMDM1NDdDN0E4ODc4N0FDRUIyMUUyRDQ4OV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HTk1hVGg1M1FKWnRBWG9FQUF3Y2JiN3gyZkVSYnFfRUFBQUYVAgLIARIAKAAYABsAFQAAJuzxz6DikvE%2FFQIoAkMzLBdAVSqfvnbItBgSZGFzaF9iYXNlbGluZV8xX3YxEQB1%2Fgdl5p0BAA%3D%3D&_nc_rid=b32127cffa&ccb=9-4&oh=00_AfMDvtWEdtNwN65iaFnkXOOEtR-W6ttellTLNCr3L_dovA&oe=68562DB4&_nc_sid=d885a2",
            has_audio: true,
            accessibility_caption: null,
            video_view_count: 0,
            video_play_count: 425901,
            product_type: "clips",
            video_duration: 84.666,
            clips_music_attribution_info: {
              artist_name: "jane",
              song_name: "Original audio",
              uses_original_audio: true,
              should_mute_audio: false,
              should_mute_audio_reason: "",
              audio_id: "3011705342342322",
            },
            is_video: true,
            owner: {
              id: "21393171",
              username: "jane",
              is_verified: true,
              profile_pic_url:
                "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=UOwY1iuLY14Q7kNvwGxpnGC&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfMoD70mIn__G3PAJReI4bkQpSODkCurTmjbCMJiB2vxvA&oe=685A30E8&_nc_sid=d885a2",
              blocked_by_viewer: false,
              restricted_by_viewer: null,
              followed_by_viewer: false,
              full_name: "Jane Williamson",
              has_blocked_viewer: false,
              is_embeds_disabled: false,
              is_private: false,
              is_unpublished: false,
              requested_by_viewer: false,
              pass_tiering_recommendation: true,
              edge_owner_to_timeline_media: {
                count: 1599,
              },
              edge_followed_by: {
                count: 1565363,
              },
            },
            edge_media_to_caption: {
              edges: [
                {
                  node: {
                    created_at: "1750272153",
                    text: "I think I like this goosey life🪿☺️🍃\n\n#crunchy #crunchymom #dayinthelife #holistic #nontoxic #homeschool #crunchymoms #momhumor #momlife #jane #janeinsane",
                    id: "17894844171126505",
                  },
                },
              ],
            },
            edge_media_to_parent_comment: {
              count: 299,
              page_info: {
                has_next_page: true,
                end_cursor:
                  '{"server_cursor": "QVFBbUdFZ185QlVSSVF4S1ZwTjV0SUZidGp6ZDNGeDV2eWQwbTY0bkw4U3pQLWVFaXU0MUI3UnRJMGJxOF96S3hYWVBHZmpyaFB5VlkwSV9aLUFNMTROeQ==", "is_server_cursor_inverse": true}',
              },
              edges: [
                {
                  node: {
                    id: "18347526892092420",
                    text: "HAHAHAAHAHAHHA gonna read your TESIS! 😂",
                    created_at: 1750359820,
                    did_report_as_spam: false,
                    owner: {
                      id: "6033455441",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/483471395_1164389188513903_6044431802761779055_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=QOCwy1KWd8QQ7kNvwHF1ucI&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfNWvGEpjWjHfQ-tkxIVoD62tUng8W2U3ohE43g2A1haFQ&oe=685A200D&_nc_sid=d885a2",
                      username: "wellness_byflor",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "18086391994676491",
                    text: "Best one to date lol 😂",
                    created_at: 1750359443,
                    did_report_as_spam: false,
                    owner: {
                      id: "5944090666",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/482803017_667846065679007_6441202725191295011_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=111&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=nUG_gQrKtH0Q7kNvwFa2kyY&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfM93kEdG8m010pLpqUXaLPxV14fzT8W9WA2dNpoq_duUw&oe=685A4010&_nc_sid=d885a2",
                      username: "homeswithgrantevans",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "17873571201367021",
                    text: "This is unhinged",
                    created_at: 1750358139,
                    did_report_as_spam: false,
                    owner: {
                      id: "431740912",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/11931106_894213503959582_1490122265_a.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=u7B0Wq9k_i8Q7kNvwEBWDtA&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfMqPhjzmwPOMAP181SOqhOHpV5WcSi9W3_3ynCClHOrhQ&oe=685A1CD5&_nc_sid=d885a2",
                      username: "anthonyblawk",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "18070689139824367",
                    text: "NGL I was hoping you’d throw your dummy down the chimney",
                    created_at: 1750356449,
                    did_report_as_spam: false,
                    owner: {
                      id: "229089249",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/499375772_18513658207033250_2563425420690466441_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=lEmW2T7frsQQ7kNvwERrsbL&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfOf2PT7gMiWjVUB4xP9hM9eGGWlwX4Rn32gPXMBoAYWkA&oe=685A3A2C&_nc_sid=d885a2",
                      username: "lissathevictorious",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "17844956370510139",
                    text: "🤣🤣🤣❤️❤️",
                    created_at: 1750356434,
                    did_report_as_spam: false,
                    owner: {
                      id: "5350574361",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/17934379_414756832256233_5368731196131901440_a.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=XvqXRtMUVogQ7kNvwF3U0bK&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfOwrK_yjoxsN7Snrh3_WnYhqJGVvopbfxsf4k9CRkCG2g&oe=685A3649&_nc_sid=d885a2",
                      username: "barbmk7",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "17865902766406513",
                    text: "You obviously are not allergic to grass haha",
                    created_at: 1750353309,
                    did_report_as_spam: false,
                    owner: {
                      id: "264638633",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/433994164_1185050675816112_2004737816296183413_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=VjkA_dS36GsQ7kNvwGLmd7y&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfM627fqq9B3nT4Ck4S0HNY3GY8i4HLYp9YAfAOGXgAPlg&oe=685A174A&_nc_sid=d885a2",
                      username: "lulumccorkle",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "18063199090932508",
                    text: "🤣",
                    created_at: 1750351806,
                    did_report_as_spam: false,
                    owner: {
                      id: "6770024",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/25011662_730363633821055_2679568987179712512_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=S8ETdejNuF8Q7kNvwGRs6_S&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfOKp7rguA5tHacLz5QWMxEzm8aCuNOcDh8FKZ8FcdY2Vg&oe=685A2F66&_nc_sid=d885a2",
                      username: "lalelizabeth",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "18007553063782801",
                    text: "Oh horse shit 🤣",
                    created_at: 1750351626,
                    did_report_as_spam: false,
                    owner: {
                      id: "39696992785",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/508307780_18066272888320786_4743140283314101446_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=MZz1FvpvBmkQ7kNvwF_fSwx&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfNoJrs71ypN6_H9K86qP637cAQVYDu7J6gdVkFIMZ9gNA&oe=685A3DA1&_nc_sid=d885a2",
                      username: "alykatee_",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
                {
                  node: {
                    id: "17849016060490653",
                    text: "I am rolling 😂😂😂😂",
                    created_at: 1750351380,
                    did_report_as_spam: false,
                    owner: {
                      id: "679547817",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/501227522_18503844757059818_703703790752752623_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=fkXDXIW40o0Q7kNvwFRZZGn&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfOi8J8wzotfSQqHKEVwWkAiJvyZu8u4Cn0x-l3-o6YSTQ&oe=685A2157&_nc_sid=d885a2",
                      username: "_perksofgrace",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                    edge_threaded_comments: {
                      count: 0,
                      page_info: {
                        has_next_page: false,
                        end_cursor: null,
                      },
                      edges: [],
                    },
                  },
                },
              ],
            },
            edge_media_preview_comment: {
              count: 299,
              edges: [
                {
                  node: {
                    id: "18086391994676491",
                    text: "Best one to date lol 😂",
                    created_at: 1750359443,
                    did_report_as_spam: false,
                    owner: {
                      id: "5944090666",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/482803017_667846065679007_6441202725191295011_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=111&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=nUG_gQrKtH0Q7kNvwFa2kyY&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfM93kEdG8m010pLpqUXaLPxV14fzT8W9WA2dNpoq_duUw&oe=685A4010&_nc_sid=d885a2",
                      username: "homeswithgrantevans",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                  },
                },
                {
                  node: {
                    id: "18347526892092420",
                    text: "HAHAHAAHAHAHHA gonna read your TESIS! 😂",
                    created_at: 1750359820,
                    did_report_as_spam: false,
                    owner: {
                      id: "6033455441",
                      is_verified: false,
                      profile_pic_url:
                        "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/483471395_1164389188513903_6044431802761779055_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QE_dnPQQ4wu9mDyMWXNHRAYOB8jcOQ_TxJE9VRReZUTgEUIXch0-khNb8H5VcwinCc&_nc_ohc=QOCwy1KWd8QQ7kNvwHF1ucI&_nc_gid=aG9nPhpAiGuGUrkmWPrm6Q&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfNWvGEpjWjHfQ-tkxIVoD62tUng8W2U3ohE43g2A1haFQ&oe=685A200D&_nc_sid=d885a2",
                      username: "wellness_byflor",
                    },
                    viewer_has_liked: false,
                    edge_liked_by: {
                      count: 0,
                    },
                    is_restricted_pending: false,
                  },
                },
              ],
            },
            taken_at_timestamp: 1750272151,
            is_ad: false,
            edge_media_preview_like: {
              count: 22926,
              edges: [],
            },
            is_affiliate: false,
            is_paid_partnership: false,
            location: null,
          },
        },
      },
      params: [
        {
          name: "url",
          type: "string",
          required: true,
          description: "Instagram post or reel URL",
        },
        {
          name: "region",
          type: "string",
          required: false,
          description: "Two-letter country code for the proxy location.",
          fullDescription: "2 letter country code to set the proxy in",
          placeholder: "US",
        },
        {
          name: "trim",
          type: "boolean",
          required: false,
          description: "Set to true for a trimmed response.",
          fullDescription: "Set to true to get a trimmed response",
          placeholder: false,
        },
        {
          name: "download_media",
          type: "boolean",
          required: false,
          description: "Set to true for permanent Supabase video/image URLs. Costs 10 credits if media is found, 1 credit otherwise.",
          fullDescription: "Set to true to download the video/images and get back permanent Supabase URLs. Costs 10 credits if media is found, 1 credit otherwise.",
          placeholder: false,
          credits: 10,
        },
        {
          name: "include_play_count",
          type: "boolean",
          required: false,
          description: "Set to false to omit video_play_count for a faster response. Defaults to true.",
          fullDescription: "Set to false to omit `video_play_count` and skip its additional fetch for a faster response. Defaults to true.",
          placeholder: true,
        },
      ],
    },
    {
      name: "Transcript",
      method: "GET",
      description:
        "Get AI transcripts with timestamp segments for videos in an Instagram post or reel. Long videos may time out.",
      fullDescription:
        `Generates AI speech-to-text for an Instagram video post or reel. Returns a transcripts array containing each video's id, shortcode, and text; no speech can produce null entries. Each result also includes transcripts[].transcript_with_timestamp: an array of {start: number, end: number, text: string} sentence/phrase segments, or null when speech or timing is unavailable. Times are seconds relative to each individual video, not the combined carousel. AI timings are approximate, not word-perfect. The existing text remains plain text. No new parameter is required, and pricing is unchanged. ${AI_TRANSCRIPTION_PRICING} For carousels, default pricing stays flat 1 credit per request. With allow_long_transcription=true, sum 10 * ceil(duration_seconds / 60) for each successfully transcribed video, rather than rounding the combined duration; images and empty video transcripts have no AI fee. ${AI_TRANSCRIPTION_RUNTIME}`,
      path: "/v2/instagram/media/transcript",
      credits: AI_TRANSCRIPTION_CREDITS,
      responseFields: [
        {
          path: "transcripts[].transcript_with_timestamp",
          name: "transcripts[].transcript_with_timestamp",
          type: "array",
          description: "Always included: sentence/phrase segments with numeric start/end in seconds relative to each video and string text, or null when speech or timing is unavailable. AI timings are approximate, not word-perfect.",
        },
      ],
      params: [
          ALLOW_LONG_TRANSCRIPTION_PARAM,
        {
          name: "url",
          type: "string",
          required: true,
          description: "Instagram post or reel URL",
        },
      ],
      sampleResponse: {
        success: true,
        transcripts: [
          {
            id: "3597267389859272809",
            shortcode: "DHsD6HGqJhp",
            text: "Let's fry up the perfect bunzel. Beautiful.  Everybody, shh. The perfect bunzel. Let me show you my bunzel. When it comes down to bunzel, we make it the crispiest, get the crunch. Heaven.",
            transcript_with_timestamp: null,
          },
        ],
      },
    },
    // {
    //   name: "Search Reels",
    //   method: "GET",
    //   description:
    //     "Search for reels by keyword. Can only return a max of 60. *Costs 1 credit per 10 reels. Might be a little slow if you request more than 20, reason is we have to scrape search results first, then scrape every reel from each results.",
    //   path: "/v1/instagram/reels/search",
    //   params: [
    //     {
    //       name: "query",
    //       type: "string",
    //       required: true,
    //       description: "Keyword to search for",
    //       placeholder: "running",
    //     },
    //     {
    //       name: "amount",
    //       type: "number",
    //       required: false,
    //       description: "Number of reels to return (max 60)",
    //       placeholder: 10,
    //     },
    //   ],
    //   sampleResponse: {
    //     success: true,
    //     credits_remaining: 9981694,
    //     reels: [
    //       {
    //         id: "3744043036998479424",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DP1g04sEa5A",
    //         url: "https://www.instagram.com/reel/DP1g04sEa5A/",
    //         caption:
    //           "With the rising popularity of hybrid training, here’s everything you need to know as a runner when incorporating lifting into your routine from expert coach @abbiedennisonfit to maximize your training. 🏋️‍♂️🏃‍♀️",
    //         thumbnail_src:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-15/565557031_1157104719083158_8739689908830923358_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFSRLOM1XJUl8wbnRxe9rLHovrLCQXvzYw_Ayt4IzUFKfmW7yHQ7UBFvhFf4jpPXRU&_nc_ohc=B_YjbljW4FMQ7kNvwGCaOc2&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeqqwkfS7txhl5Bp3k5FzNZxzdcGMtjimnwglm-EnPa8w&oe=68F5BD97&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-15/565557031_1157104719083158_8739689908830923358_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFSRLOM1XJUl8wbnRxe9rLHovrLCQXvzYw_Ayt4IzUFKfmW7yHQ7UBFvhFf4jpPXRU&_nc_ohc=B_YjbljW4FMQ7kNvwGCaOc2&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afef3rx84NlqQ6y3H5SiixKNDQl23PdbW2TBmUfXnpvveA&oe=68F5BD97&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/o1/v/t2/f2/m86/AQMMUqzH7-QP-VU_TMyHmXPHoB_hnMdObjAOVaVV_YVstn1CDiLKRNMJu177aOzJx2PY8Y1Ui3adAjKJxjDKsE5UsaOn4wp9dt1deaQ.mp4?_nc_cat=103&_nc_oc=Adkzrw2US_6jcRXZtE3fg0qGX10hN2WevFUbH7HXAupR6ZQ8IWkP2xd9Gd_ZvfmJEzY&_nc_sid=5e9851&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_ohc=8RPKpNYEaCQQ7kNvwHckSux&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTU3NDgzNzgwMzg5ODY1OCwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjQ5LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=9b654ff84def05e2&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNDQ5N0FBMDU3NjQyRTQ5Q0M3MURBREQ5Qzg3RTg4MF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HR1d2dVNFN3JJbkF5VVFGQUExd0c4ZExkUVpYYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmxNyK_s-TzAUVAigCQzMsF0BI7tkWhysCGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&_nc_zt=28&oh=00_AfdhdvEzaiBBvCs0JrP02nuX4PWn_oXV5nKBKVtdptJS2w&oe=68F1FCA4",
    //         has_audio: false,
    //         accessibility_caption: null,
    //         video_view_count: 3770,
    //         video_play_count: 14750,
    //         product_type: "clips",
    //         video_duration: 49.866,
    //         clips_music_attribution_info: {
    //           artist_name: "joinladder",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "24452552341111704",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "2028540658",
    //           username: "joinladder",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/414699760_1541932796554865_7348215616885103575_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40MDAuYzIifQ&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QFSRLOM1XJUl8wbnRxe9rLHovrLCQXvzYw_Ayt4IzUFKfmW7yHQ7UBFvhFf4jpPXRU&_nc_ohc=sbtSZ73M3qEQ7kNvwFZO-oH&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfctSPeqgI2yErkP99LpMcbygvps7584rVYZvlMssVpVpQ&oe=68F5F43B&_nc_sid=d885a2",
    //           full_name: "Ladder",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 411575,
    //           post_count: 1107,
    //         },
    //         taken_at: "2025-10-15T16:13:09.000Z",
    //         is_ad: false,
    //         like_count: 350,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 5,
    //         comments: [
    //           {
    //             id: "18012401585627100",
    //             text: "HYBRID 🐐!",
    //             owner: {
    //               id: "370586152",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/87236753_2400841140245926_166946710235381760_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFSRLOM1XJUl8wbnRxe9rLHovrLCQXvzYw_Ayt4IzUFKfmW7yHQ7UBFvhFf4jpPXRU&_nc_ohc=zes52-H7dnAQ7kNvwGKoyEw&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcV3H1wR4R6SdYt87mlxLEfHpjjZNGhqJQQfayR0WLI1Q&oe=68F5D0B5&_nc_sid=d885a2",
    //               username: "edsel",
    //             },
    //             like_count: 1,
    //             created_at: "2025-10-15T17:20:33.000Z",
    //           },
    //           {
    //             id: "18065462174368601",
    //             text: "So well said! 👏",
    //             owner: {
    //               id: "68271436981",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/538400719_17895934848276982_5977579541004963910_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFSRLOM1XJUl8wbnRxe9rLHovrLCQXvzYw_Ayt4IzUFKfmW7yHQ7UBFvhFf4jpPXRU&_nc_ohc=LDP5Xz_V1JoQ7kNvwGhxUqk&_nc_gid=CGRNPnxZLmzbt_lv86M_ng&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afc-mTVCUB5mHpxUuJSQ8MB5Dl4WXRU-uSi8rMasSZuMWg&oe=68F5E040&_nc_sid=d885a2",
    //               username: "coachyasmeenthebean",
    //             },
    //             like_count: 2,
    //             created_at: "2025-10-15T17:11:33.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3688898324799754410",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DMxmXtWORCq",
    //         url: "https://www.instagram.com/reel/DMxmXtWORCq/",
    //         caption:
    //           "Running IS SO NATURAL! So let’s bring it back down to basics and use a couple tips to get you back to running! ✨\n.\nWhat “running tip” has helped your form the most!?",
    //         thumbnail_src:
    //           "https://scontent-atl3-1.cdninstagram.com/v/t51.2885-15/526749178_18516886933023048_6639429883423121774_n.jpg?stp=c0.882.2268.2268a_dst-jpg_e35_s640x640_sh0.08_tt6&_nc_ht=scontent-atl3-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QHIkTieN4SOx7iLhz7vrezFqIfLNtnywYve__d8sVpu-JJ2BIu51-WRZuElUAGIErs&_nc_ohc=GJud7W9cLlsQ7kNvwFbHPYb&_nc_gid=wbvdbPBBRGKFT3wuniOqGQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AffLbudqnLxcZh7R6K6QbUA6oXQNjCe2KM4dIqAckoHivQ&oe=68F5EE65&_nc_sid=d885a2",
    //         display_url:
    //           "https://scontent-atl3-1.cdninstagram.com/v/t51.2885-15/526749178_18516886933023048_6639429883423121774_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_ht=scontent-atl3-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QHIkTieN4SOx7iLhz7vrezFqIfLNtnywYve__d8sVpu-JJ2BIu51-WRZuElUAGIErs&_nc_ohc=GJud7W9cLlsQ7kNvwFbHPYb&_nc_gid=wbvdbPBBRGKFT3wuniOqGQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcitVOwGEnyrXta-cGnnnXCSwY1syLI5R1TEkjJ4cPSoA&oe=68F5EE65&_nc_sid=d885a2",
    //         video_url:
    //           "https://scontent-atl3-3.cdninstagram.com/o1/v/t2/f2/m412/AQNZNFwZkX8Yg4viQWhqhVFn0jJNrprdCDHJYXJxts2T7xWq_66nH3kdW9AopkNMENxI25FwbcLXsFZ7UW1o2BsFhIkZh5XmBdlbvljjKWRpGA.mp4?_nc_cat=108&_nc_sid=5e9851&_nc_ht=scontent-atl3-3.cdninstagram.com&_nc_ohc=JyfVgRIwEcEQ7kNvwHU3AKx&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuMTA4MC5kYXNoX2gyNjQtYmFzaWMtZ2VuMl8xMDgwcCIsInhwdl9hc3NldF9pZCI6NzYwNDI3Nzk2OTM3NzQzLCJ2aV91c2VjYXNlX2lkIjoxMDgyNywiZHVyYXRpb25fcyI6NTAsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=5dbe4d0bebcb000f&_nc_vs=HBksFQIYRWZiX3Blcm1hbmVudC8yQTQwQUZDREZEMkM1MDBDRTMyRTlDQjJENTA0MDI5MF9tdF8wX3ZpZGVvX2Rhc2hpbml0Lm1wNBUAAsgBEgAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dKV0JMeDlYT3B0YU84c0NBT0VxN2c4eUtqUUVicV9FQUFBRhUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACae8LXL3ObZAhUCKAJDMywXQEl6n752yLQYGmRhc2hfaDI2NC1iYXNpYy1nZW4yXzEwODBwEQB1_gdllqkBAA&_nc_gid=wbvdbPBBRGKFT3wuniOqGQ&_nc_zt=28&oh=00_AffTE8o0eO9vX0PANdqz1EaY1FZUo4UoUrx2_qmFnU7Tjw&oe=68F5D628",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 129901,
    //         video_play_count: 354617,
    //         product_type: "clips",
    //         video_duration: 50.958,
    //         clips_music_attribution_info: {
    //           artist_name: "_charihawkins",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "4028176267394486",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "18391047",
    //           username: "_charihawkins",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://scontent-atl3-1.cdninstagram.com/v/t51.2885-19/87861832_204457680957913_1821855222075490304_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmV4cGVyaW1lbnRhbCJ9&_nc_ht=scontent-atl3-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QHIkTieN4SOx7iLhz7vrezFqIfLNtnywYve__d8sVpu-JJ2BIu51-WRZuElUAGIErs&_nc_ohc=cJtNe9dn7fYQ7kNvwEfW8Dd&_nc_gid=wbvdbPBBRGKFT3wuniOqGQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeUSvI0_6RY2TFs9TAk3W7gxW0y30hExmhLY0E_m4RcJA&oe=68F5CEAD&_nc_sid=d885a2",
    //           full_name: "Chari Hawkins",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 1156482,
    //           post_count: 1718,
    //         },
    //         taken_at: "2025-07-31T14:18:17.000Z",
    //         is_ad: false,
    //         like_count: 13463,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 143,
    //         comments: [
    //           {
    //             id: "17964623390993367",
    //             text: "Awesome but which trainers pls",
    //             owner: {
    //               id: "1631532406",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://scontent-atl3-3.cdninstagram.com/v/t51.2885-19/537761320_18521154505044407_8696756238745088227_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmV4cGVyaW1lbnRhbCJ9&_nc_ht=scontent-atl3-3.cdninstagram.com&_nc_cat=111&_nc_oc=Q6cZ2QHIkTieN4SOx7iLhz7vrezFqIfLNtnywYve__d8sVpu-JJ2BIu51-WRZuElUAGIErs&_nc_ohc=Cmn-pyhvYUAQ7kNvwFi43Ac&_nc_gid=wbvdbPBBRGKFT3wuniOqGQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afd0eqxaIm7Hi9K-5F-d1-bjWrpO7o1_IbipAYSWJUUjOw&oe=68F5D3F5&_nc_sid=d885a2",
    //               username: "bhupsgill",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-11T19:59:00.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3741064585298368650",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DPq7mtYgNiK",
    //         url: "https://www.instagram.com/reel/DPq7mtYgNiK/",
    //         caption: "#reel #advice #running",
    //         thumbnail_src:
    //           "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/562885838_2022790965152197_7587951513268960853_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QFdTQyJjcR7BLFzNaIMOA_JnhYP2TdVsnOzVuz0x1tKcrNjC44kQuEkZ-Z3y10f_kE&_nc_ohc=yhx9u291jr8Q7kNvwFIbR2W&_nc_gid=jHMbPRDMXCHBmygmcP0MdA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdXrgy20hRQkKUH7lEIvvxgaYjmsvdOKxPFopA0TQHszQ&oe=68F5DCDA&_nc_sid=d885a2",
    //         display_url:
    //           "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-15/562885838_2022790965152197_7587951513268960853_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QFdTQyJjcR7BLFzNaIMOA_JnhYP2TdVsnOzVuz0x1tKcrNjC44kQuEkZ-Z3y10f_kE&_nc_ohc=yhx9u291jr8Q7kNvwFIbR2W&_nc_gid=jHMbPRDMXCHBmygmcP0MdA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeOTkkRd3e_4mb0CiawgiNUJ9EFsNL_7KlJD4tBHdjKjg&oe=68F5DCDA&_nc_sid=d885a2",
    //         video_url:
    //           "https://scontent-lga3-3.cdninstagram.com/o1/v/t2/f2/m86/AQMYcykzC8MDhekwtkLOe1kn7j_NUNWZPbOGtS2sgGIsioYbrr72VefZ7piM6Oc4PZYxOncD97CQSW7rcYwjVAPngCot2Jhznq4_p7I.mp4?_nc_cat=106&_nc_sid=5e9851&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_ohc=B8zpKUhF9GkQ7kNvwHdsUyi&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6NDI4NDA3NzY1ODU0MDE0NSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjYyLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=f6776e764bd8b47d&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9CMTRDNkFFMkJDMkE5Rjk1ODJDMkUyMzcyRkVENjlBNF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRFFVbkNIS2xIWmE5S3dFQUYwNXJiR0czZ1ZYYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAm4qG48JGWnA8VAigCQzMsF0BPJmZmZmZmGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=jHMbPRDMXCHBmygmcP0MdA&_nc_zt=28&oh=00_AfemDbG26MaeUJCBOZjJd8AJYwRs9b28Kz8MCORuYsbr4A&oe=68F1F91B",
    //         has_audio: false,
    //         accessibility_caption: null,
    //         video_view_count: 750,
    //         video_play_count: 1499,
    //         product_type: "clips",
    //         video_duration: 62.3,
    //         clips_music_attribution_info: {
    //           artist_name: "nikoschultzzz",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "2332084043912295",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "18640324565",
    //           username: "nikoschultzzz",
    //           is_verified: false,
    //           profile_pic_url:
    //             "https://scontent-lga3-1.cdninstagram.com/v/t51.2885-19/520225429_18094972960620566_8440452482976979226_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-lga3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QFdTQyJjcR7BLFzNaIMOA_JnhYP2TdVsnOzVuz0x1tKcrNjC44kQuEkZ-Z3y10f_kE&_nc_ohc=LfwqSE7i438Q7kNvwHIRpgr&_nc_gid=jHMbPRDMXCHBmygmcP0MdA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdjvWYeE7Fa99h64JYy99LI3dpjdgu4cNV_Ox6-mhe9wg&oe=68F5D7CE&_nc_sid=d885a2",
    //           full_name: "Niko🥇Schultz",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 15624,
    //           post_count: 40,
    //         },
    //         taken_at: "2025-10-11T13:35:21.000Z",
    //         is_ad: false,
    //         like_count: 37,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 0,
    //         comments: [],
    //       },
    //       {
    //         id: "3379152268890770689",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "C7lKRXFMI0B",
    //         url: "https://www.instagram.com/reel/C7lKRXFMI0B/",
    //         caption:
    //           "16 years of coaching running technique distilled down to these simple cues and within 30 minutes of practice the transformation is done.\n\nRunning is a series of single legged alternate hops, where in split seconds we have to balance the huge weight that is our head and reassemble all our boney segments and tissue that stand erect on a relatively small base of support (our feet). \n\nFirst we strip the movement right back and relearn to perform a rhythmic jump, with an upright posture, landing flat footed with a soft shock absorbing knee.\n\nTo become a skilled runner you have to reconnect with running as naturally as possible, otherwise you lose touch with your innate efficiency and run the risk of falling into a constant cycle of injury.\n.\nSkillful natural running is focused on refining these 3 things:\n\n• Posture (upright, head, chest over hips) lead with your heart, stop chasing your head.\n\n• Rhythm (180 steps per minute. Pick your feet up. Think light relaxed feet that pull up from the ground, rather than push off the ground.  Use your hamstrings!\n\n• Relaxation - (relax shoulders feet wrists. reconnect with nasal breathing techniques to remain calm and aid efficiency and recovery. \n\nIf you can’t explain it simply, you don’t understand it well enough.\n\nAlbert Einstein\n\n#run\n#running \n#runningtechnique",
    //         thumbnail_src:
    //           "https://instagram.fbey21-2.fna.fbcdn.net/v/t51.2885-15/496933423_583251104786183_3889562323963703203_n.jpg?stp=c0.280.720.720a_dst-jpg_e15_s640x640_tt6&_nc_ht=instagram.fbey21-2.fna.fbcdn.net&_nc_cat=111&_nc_oc=Q6cZ2QFvhbgqh98qeBgwA4rThnzSTMZqZ1P6C3KnPfMFblW4yZIGwvdVrPDhX9rMXwmeSf0&_nc_ohc=pXxSAnAHEAwQ7kNvwFb8dOZ&_nc_gid=yJs0pHnijHDM3Os4UP3S5w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfctE9ZNp-bwRVEImnAd1hj1S6EqOoitP8dz6r7yZoc98Q&oe=68F5EAC6&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fbey21-2.fna.fbcdn.net/v/t51.2885-15/496933423_583251104786183_3889562323963703203_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbey21-2.fna.fbcdn.net&_nc_cat=111&_nc_oc=Q6cZ2QFvhbgqh98qeBgwA4rThnzSTMZqZ1P6C3KnPfMFblW4yZIGwvdVrPDhX9rMXwmeSf0&_nc_ohc=pXxSAnAHEAwQ7kNvwFb8dOZ&_nc_gid=yJs0pHnijHDM3Os4UP3S5w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AffzDl0i3VUGm7FJp5u1zjXQ1ZwVMRAi5jGZ7w5CgHjLAA&oe=68F5EAC6&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fbey21-2.fna.fbcdn.net/o1/v/t2/f2/m82/AQNGQTgfA7juwEYYsXYgvcyBmUt5pRk9PpCX-cuJKO8hkYRlcqwtEGaYfhyqgpq87CcZYHdsc0FdqWEJD5QDARP1vLiD-GLZMLLjWxc.mp4?_nc_cat=101&_nc_oc=Adk-Ck731A4sWe6s7bRpzW_EDxuP7ejhXhBwaHhXqLh-LQobAi-lgyQOu4k8DmrGwyc&_nc_sid=5e9851&_nc_ht=instagram.fbey21-2.fna.fbcdn.net&_nc_ohc=NOLxiwHn9R0Q7kNvwGmCKIG&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MzQyNTE0MDM1NTI2NTU5LCJhc3NldF9hZ2VfZGF5cyI6NTAzLCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NzcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=58576960f70afaf7&_nc_vs=HBksFQIYT2lnX3hwdl9yZWVsc19wZXJtYW5lbnRfcHJvZC8wNTQ4QkYyQUIwMjVERTcwRTEyMTFFMUNDNkEwMjU4Nl92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HUG5wcEJwTXNvRjhnSW9CQUROOHNhV1BfX0lHYnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmvq7YtvjgmwEVAigCQzMsF0BTXdLxqfvnGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=yJs0pHnijHDM3Os4UP3S5w&_nc_zt=28&oh=00_Afd5n3DxIi4cUG13bopHC9k9IBi2SIfA41PXDCle71NRhw&oe=68F1CCD6",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 523868,
    //         video_play_count: 895978,
    //         product_type: "clips",
    //         video_duration: 77.466,
    //         clips_music_attribution_info: {
    //           artist_name: "Timber Timbre",
    //           song_name: "Run From Me",
    //           uses_original_audio: false,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "212437172723491",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "255105071",
    //           username: "thenaturallifestylist",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://instagram.fbey21-2.fna.fbcdn.net/v/t51.2885-19/516817506_18507757801001072_6574707119813888920_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fbey21-2.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QFvhbgqh98qeBgwA4rThnzSTMZqZ1P6C3KnPfMFblW4yZIGwvdVrPDhX9rMXwmeSf0&_nc_ohc=XhRg2TSo-8wQ7kNvwHqksM7&_nc_gid=yJs0pHnijHDM3Os4UP3S5w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afetx5H5xplTHX_0XkiwZVX4rrmrISRytlefeZP2hY13Dg&oe=68F5F492&_nc_sid=d885a2",
    //           full_name: "Tony Riddle",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 148540,
    //           post_count: 3997,
    //         },
    //         taken_at: "2024-05-30T05:22:11.000Z",
    //         is_ad: false,
    //         like_count: 19096,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 226,
    //         comments: [],
    //       },
    //       {
    //         id: "3743817520664213274",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DP0tjMPEvca",
    //         url: "https://www.instagram.com/reel/DP0tjMPEvca/",
    //         caption:
    //           "Runner’s 10 Minute Mobility Routine\n\nYou don’t need hour-long routines or complicated movements to make a difference. Just 10 minutes of the right movements, a few times each week, can keep your body moving well and your stride feeling easy.\n\nConsistency wins, a little mobility done often will always top trump high intensity every so often.\n\nIf you want more ways to improve your running and overall strength & fitness then comment ‘RSP’ and I’ll send you more info about my runstrong programme. \n\nFollow @sjc.physio and my clinic @sjc.physio.clinic for simple, effective guidance that helps you move better and run stronger.",
    //         thumbnail_src:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-15/565415053_1273452861114984_3984647866288621528_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QH3scD68TZRoVziKRtNgZJVJ1ECx-6UOccFfRc6jByY6Zlx8LOQmQVmxK_ubCN_GwE&_nc_ohc=cs8_M3YuOh0Q7kNvwG5_z8R&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afc0K1LqESpHJ6K5TsVxYsJNgAg_SsWzep5pQWqx78VLFQ&oe=68F5F14A&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-15/565415053_1273452861114984_3984647866288621528_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QH3scD68TZRoVziKRtNgZJVJ1ECx-6UOccFfRc6jByY6Zlx8LOQmQVmxK_ubCN_GwE&_nc_ohc=cs8_M3YuOh0Q7kNvwG5_z8R&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdlDvds2YqirrLXLphcK06Uv245x-6t9ePBs8mtVHY9KA&oe=68F5F14A&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fsac1-1.fna.fbcdn.net/o1/v/t2/f2/m86/AQNYRLctFMKSOEcYGhI8BHMVZLc_ByKmCeiSsRtXElYV80VL6ub4q5va0_uPqXW8Bj6ttGwPAY_DY3pQG6rjMJrHcgPr9162ey4dxks.mp4?_nc_cat=111&_nc_oc=AdnS3G07ji8VQf2ZEUdZtZhN_nJ7v3dkPbGxWxfahGNfUSWmAIkk6w2khnhszehP-2A&_nc_sid=5e9851&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_ohc=LjuJ0oRUvGkQ7kNvwHVmGmr&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjAzMTg3MTU3MDk5NzI0MSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjk0LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=ae8caffb489eb42&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC80RDRFRTUwQ0UwNjJGQzc4Mjc0QkRGMkVENjBFRjBBQV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HTFBhdENHcWZ6NWR2TzBDQUtsVGVyMWFBbGRZYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAm8r-_877-mwcVAigCQzMsF0BXt2yLQ5WBGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&_nc_zt=28&oh=00_AfeAiMwn7EwcKTWJfnlyL8KFZ09puQ-zFTpfr3Rj7RvXiQ&oe=68F1F780",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 4965,
    //         video_play_count: 12604,
    //         product_type: "clips",
    //         video_duration: 94.866,
    //         clips_music_attribution_info: {
    //           artist_name: "sjc.physio",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "810384148378696",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "25834392463",
    //           username: "sjc.physio",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/431115981_263423640143131_5665780355650325939_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2QH3scD68TZRoVziKRtNgZJVJ1ECx-6UOccFfRc6jByY6Zlx8LOQmQVmxK_ubCN_GwE&_nc_ohc=T7bQHp37KLsQ7kNvwHLiwVr&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afd3mCcUx2HUlRbrTgz7zs9IriBpOxZaoJuvIn_XuqA_Vg&oe=68F5C93F&_nc_sid=d885a2",
    //           full_name: "Sam Caddick | Running Physio & Coach",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 94973,
    //           post_count: 738,
    //         },
    //         taken_at: "2025-10-15T08:48:36.000Z",
    //         is_ad: false,
    //         like_count: -1,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 4,
    //         comments: [
    //           {
    //             id: "17986471880902986",
    //             text: "They look great. What is that block you’re kneeling on towards the end?",
    //             owner: {
    //               id: "1431590396",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/504391967_18504003145038397_9030986831462356239_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby45NjAuYzIifQ&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=101&_nc_oc=Q6cZ2QH3scD68TZRoVziKRtNgZJVJ1ECx-6UOccFfRc6jByY6Zlx8LOQmQVmxK_ubCN_GwE&_nc_ohc=duOfeAjO1vAQ7kNvwEbe8KY&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afe9QFs2N3K2w36joYWuMcZrQWPCwS1wLR6rahzRBj-UCQ&oe=68F5D965&_nc_sid=d885a2",
    //               username: "reidy_78",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T18:54:15.000Z",
    //           },
    //           {
    //             id: "18079139768089887",
    //             text: "How often we should do mobility routine?",
    //             owner: {
    //               id: "13084981200",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fsac1-1.fna.fbcdn.net/v/t51.2885-19/285941804_550897609782009_616310551244465824_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42ODguYzIifQ&_nc_ht=instagram.fsac1-1.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2QH3scD68TZRoVziKRtNgZJVJ1ECx-6UOccFfRc6jByY6Zlx8LOQmQVmxK_ubCN_GwE&_nc_ohc=l9DUYi8Cm_kQ7kNvwHL7Kqk&_nc_gid=bT4bDdttfvmbnmEiLpcqGg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfccMBGR_7YK3d_u_2ZGohXwXZeSK93t7fYrN0EriM6ttw&oe=68F5E5E6&_nc_sid=d885a2",
    //               username: "liniguimaraes",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T09:26:21.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3697197385102380821",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DNPFW7jh88V",
    //         url: "https://www.instagram.com/reel/DNPFW7jh88V/",
    //         caption:
    //           "The question I got most often when I came off of social media was “where did Goggins go?” \n\nPeople speculated that my knees were bad, maybe my health, maybe even a deep depression. It was none of that. \n\nSimply put, I grow in the darkness not in the light. \n\nStay hard!",
    //         thumbnail_src:
    //           "https://instagram.fbom20-1.fna.fbcdn.net/v/t51.2885-15/531087284_18405845509112925_8658976263449556204_n.jpg?stp=c0.280.720.720a_dst-jpg_e15_s640x640_tt6&_nc_ht=instagram.fbom20-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QG-MwaMK0-KprJg6Gwxx9pT11942YMwvAcb5hbLvMJbRIEtrGWI0HvV4Qk7GQr6XNE&_nc_ohc=fh8wgLNvDpQQ7kNvwE8Vg3k&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeR-9PzsO_Jp2xWB5fXzWu-udoE98L5uqT8tjRdskQqFg&oe=68F5E4A4&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fbom20-1.fna.fbcdn.net/v/t51.2885-15/531087284_18405845509112925_8658976263449556204_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbom20-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QG-MwaMK0-KprJg6Gwxx9pT11942YMwvAcb5hbLvMJbRIEtrGWI0HvV4Qk7GQr6XNE&_nc_ohc=fh8wgLNvDpQQ7kNvwE8Vg3k&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AffYo9KI0ug26bv_0CxHg2TntnWP3fDMYM-r36z9hvHEOA&oe=68F5E4A4&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fbom20-1.fna.fbcdn.net/o1/v/t2/f2/m86/AQPOZB4P7YuJimZ44QXtGGfqJKuHnBvp59Eh3vuIrizKCcM6xdoN1XAMhu3bEcofMOEGcRBrfeYhADkE3DTLDPca11eiWWUx4MYbzu8.mp4?_nc_cat=109&_nc_oc=AdnZbP1qRuaMIj9FiRRN25p0q8cxa8B9dEVd0WZKWzhn-GBafQa_twVC3Wx5j-5_gZs&_nc_sid=5e9851&_nc_ht=instagram.fbom20-1.fna.fbcdn.net&_nc_ohc=-2C6JTZQjY8Q7kNvwEWc-eU&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTQzNjE2MjgxMDkzNjY0MCwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjQ4LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=1a2c2e21fd90b579&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xMTRBMkY3MEI3QzExMDlDNTdBQjY1MDUwQjEzODdBM192aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HT0Q3blI5ZTc4VkE1TEZYQUd2SVZINE1fWUZDYnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmgPX74taLjQUVAigCQzMsF0BIgAAAAAAAGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&_nc_zt=28&oh=00_AfdhzebD6SpWqJ-cxkTstGuD-LRR02bjfFply0WkR8D4PA&oe=68F1F18A",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 11544096,
    //         video_play_count: 30325471,
    //         product_type: "clips",
    //         video_duration: 49,
    //         clips_music_attribution_info: {
    //           artist_name: "davidgoggins",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "601664252823286",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "3544528924",
    //           username: "davidgoggins",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://instagram.fbom20-1.fna.fbcdn.net/v/t51.2885-19/312997181_858626005139514_2931723474253028126_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4zMjAuYzIifQ&_nc_ht=instagram.fbom20-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QG-MwaMK0-KprJg6Gwxx9pT11942YMwvAcb5hbLvMJbRIEtrGWI0HvV4Qk7GQr6XNE&_nc_ohc=JAUvr1pE9E0Q7kNvwEvYg2s&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcHUzFJTP9QTzeqPYrhW9c62IrGMDIYpGrtgvW6FzJonQ&oe=68F5CA36&_nc_sid=d885a2",
    //           full_name: "David Goggins",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 13999079,
    //           post_count: 122,
    //         },
    //         taken_at: "2025-08-12T00:59:42.000Z",
    //         is_ad: false,
    //         like_count: 2423024,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 18729,
    //         comments: [
    //           {
    //             id: "18290887480281318",
    //             text: "neden özürlü gibi koşuyorsun amk asiri merak ediyorum",
    //             owner: {
    //               id: "59214042181",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fbom20-1.fna.fbcdn.net/v/t51.2885-19/541242122_17960173232970182_4358700941949830130_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fbom20-1.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QG-MwaMK0-KprJg6Gwxx9pT11942YMwvAcb5hbLvMJbRIEtrGWI0HvV4Qk7GQr6XNE&_nc_ohc=yE61XY8TVzQQ7kNvwGNfc9N&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdVkoausPTYOsXDwIP4J2hurK9PPXY3t0I30N9VP8i13g&oe=68F5D6A4&_nc_sid=d885a2",
    //               username: "eyubte",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T20:23:12.000Z",
    //           },
    //           {
    //             id: "18350009806161207",
    //             text: "❤️ Stay hard! You are an inspiration. Thank you for being you!",
    //             owner: {
    //               id: "8626460059",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fbom20-2.fna.fbcdn.net/v/t51.2885-19/183457714_1819438368232512_8817983417833335844_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fbom20-2.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QG-MwaMK0-KprJg6Gwxx9pT11942YMwvAcb5hbLvMJbRIEtrGWI0HvV4Qk7GQr6XNE&_nc_ohc=zZNNpL_t_RYQ7kNvwFa-c_A&_nc_gid=PA0Ll3SAUKHcd6VZ9WF12A&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afd0IfqHSG7Z3um3w_o1zvTosnjrP67YR93UCkH93GMZSg&oe=68F5F313&_nc_sid=d885a2",
    //               username: "torrez_art",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T20:00:14.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3644949911826620377",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DKVdqIOhF_Z",
    //         url: "https://www.instagram.com/reel/DKVdqIOhF_Z/",
    //         caption:
    //           "no gatekeeping: beginner running tips that actually work 💅🏽\n\n#Runner #beginnerrunner #runningtips",
    //         thumbnail_src:
    //           "https://instagram.fphl1-1.fna.fbcdn.net/v/t51.2885-15/503157575_2034599983695062_710889559799422569_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QFDNe9andjhhuhyb2yGHxLZ65H5LVCdrpddgdaA5t9ntvG9Ejw60tAO4vjbJDTAQj0&_nc_ohc=mf67CErQz5kQ7kNvwEUOC3a&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afcn0dgoSgQU3gXSRpcJCSZMt5MwmTKBfEu9i7-izWOItQ&oe=68F5EC73&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fphl1-1.fna.fbcdn.net/v/t51.2885-15/503157575_2034599983695062_710889559799422569_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QFDNe9andjhhuhyb2yGHxLZ65H5LVCdrpddgdaA5t9ntvG9Ejw60tAO4vjbJDTAQj0&_nc_ohc=mf67CErQz5kQ7kNvwEUOC3a&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfehCSDGdo16RwvDlfCQiemu9pSsb859IcuOVhpxf05pqA&oe=68F5EC73&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fphl1-1.fna.fbcdn.net/o1/v/t2/f2/m367/AQMK57RuEViIjxGHPBL2rYMJZMYJb7KcQPBJVhXnZK3bjFfdvpdS_-K64LJPBdB62r2fxU2X4O4q5fh7PyExDuHQxEvAqY5Hsdjb9nQ.mp4?_nc_cat=110&_nc_oc=Adm33UFUeUzmv7PEOIk0-BkLB50xAvl1_yyt8jTy9VCwrKaHVCX1g5d_yAbznfxO8r8&_nc_sid=5e9851&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_ohc=pfF_KKWZ0v4Q7kNvwGY91v2&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTExMjUyNjIzMDY3MDE5OCwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjU2LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=e34aa86939aa6eea&_nc_vs=HBksFQIYQGlnX2VwaGVtZXJhbC80NDQ3MzBFNjkwMkFCM0E3MTI5ODA4NTZFQ0IzNEZBQV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HTWxQLUIyQlMzUFRvWm9HQUhLYW1vV2xob29rYnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAm7K3CrMb1-QMVAigCQzMsF0BMQAAAAAAAGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&_nc_zt=28&oh=00_AfdJJE7dn6dbnCJGf9O35EQ64T0umQieTaq3EVElVikdiA&oe=68F5E7FB",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 437,
    //         video_play_count: 6641,
    //         product_type: "clips",
    //         video_duration: 56.5,
    //         clips_music_attribution_info: {
    //           artist_name: "vanessanhattaway",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "2110525109448071",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "38729817",
    //           username: "vanessanhattaway",
    //           is_verified: false,
    //           profile_pic_url:
    //             "https://instagram.fphl1-1.fna.fbcdn.net/v/t51.2885-19/527437489_18526040794009818_939945512121048976_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_cat=106&_nc_oc=Q6cZ2QFDNe9andjhhuhyb2yGHxLZ65H5LVCdrpddgdaA5t9ntvG9Ejw60tAO4vjbJDTAQj0&_nc_ohc=G9v5g_NSQkIQ7kNvwG8VmGq&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AffpUJNYZbIJmr5qQgm9RUvedRum2nD6cy7q8byGNy0sQA&oe=68F5D222&_nc_sid=d885a2",
    //           full_name: "Vanessa Hattaway",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 25583,
    //           post_count: 232,
    //         },
    //         taken_at: "2025-05-31T22:53:02.000Z",
    //         is_ad: false,
    //         like_count: -1,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: {
    //           id: "213413990",
    //           has_public_page: true,
    //           name: "Newport Beach, California",
    //           slug: "newport-beach-california",
    //           address_json:
    //             '{"street_address": "", "zip_code": "", "city_name": "Newport Beach, California", "region_name": "", "country_code": "", "exact_city_match": true, "exact_region_match": false, "exact_country_match": false}',
    //         },
    //         comment_count: 9,
    //         comments: [
    //           {
    //             id: "18060318059055213",
    //             text: "Do you have any brands of running shoes that you recommend?",
    //             owner: {
    //               id: "33606588",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fphl1-1.fna.fbcdn.net/v/t51.2885-19/544156659_18527218516006589_2451016658005432159_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2QFDNe9andjhhuhyb2yGHxLZ65H5LVCdrpddgdaA5t9ntvG9Ejw60tAO4vjbJDTAQj0&_nc_ohc=PAIGVe5MSDMQ7kNvwFcbNdH&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcHhTRxuObJHK9_mqcTn8Ir-ar1v6KwmcqLH7-RFlBXFQ&oe=68F5E989&_nc_sid=d885a2",
    //               username: "alissamiyamoto",
    //             },
    //             like_count: 1,
    //             created_at: "2025-08-06T21:11:52.000Z",
    //           },
    //           {
    //             id: "17955044039977733",
    //             text: "Beginner tip: download @kali.curated 🫣🧡",
    //             owner: {
    //               id: "48156568982",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fphl1-1.fna.fbcdn.net/v/t51.2885-19/447849373_3422431034715372_912385784664004663_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40OTEuYzIifQ&_nc_ht=instagram.fphl1-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QFDNe9andjhhuhyb2yGHxLZ65H5LVCdrpddgdaA5t9ntvG9Ejw60tAO4vjbJDTAQj0&_nc_ohc=EB-hbkh85qUQ7kNvwFezyFT&_nc_gid=3WSgkEKY2Ck_TJ-0awUVjA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdSoDrU1VqbJcvn3SsF6sSC92z9tv7RWEOdZ7icmAargQ&oe=68F5E8D7&_nc_sid=d885a2",
    //               username: "kali.curated",
    //             },
    //             like_count: 0,
    //             created_at: "2025-07-09T17:47:07.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3742197142791187513",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DPu9HlvjOw5",
    //         url: "https://www.instagram.com/reel/DPu9HlvjOw5/",
    //         caption:
    //           "We asked Chicago Runnas why they’re running the marathon today ✨🙌\n\nEveryone’s out here with their own story, and that’s what makes this day so special.\n\n#RunnaCommunity #ChicagoMarathon #partoftheplan",
    //         thumbnail_src:
    //           "https://scontent-ber1-1.cdninstagram.com/v/t51.2885-15/564905014_787180087429386_8041944452234726896_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QEWbRiyNfe8G6_TUaH4nmIBD3SodhNEAJLc8zL1PnbhERATXWpNOvK-H90UiQvKOlw&_nc_ohc=PT4QwX9HSh8Q7kNvwEnFzgz&_nc_gid=RIwskvP7GECzGCf5PwDV-w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcE9qnPtNWCUiyhg84qIhqX4Ws-ZbpbboVOPRwl9n5HMQ&oe=68F5D003&_nc_sid=d885a2",
    //         display_url:
    //           "https://scontent-ber1-1.cdninstagram.com/v/t51.2885-15/564905014_787180087429386_8041944452234726896_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QEWbRiyNfe8G6_TUaH4nmIBD3SodhNEAJLc8zL1PnbhERATXWpNOvK-H90UiQvKOlw&_nc_ohc=PT4QwX9HSh8Q7kNvwEnFzgz&_nc_gid=RIwskvP7GECzGCf5PwDV-w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afc1EnFyDstnia_L2XQpICGbHoYAdXubTAFdowmL-9Y7wQ&oe=68F5D003&_nc_sid=d885a2",
    //         video_url:
    //           "https://scontent-ber1-1.cdninstagram.com/o1/v/t16/f2/m69/AQO50Qn1vnrGIfNRAaGlebwwKQgnHYNq9bJ-fCBT1EvrAUZaKp4E3UvGlLpLHxynuAswYh35nmwnt0KvidpI7ZQl.mp4?strext=1&_nc_cat=106&_nc_sid=5e9851&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_ohc=QgmYkGQKGNcQ7kNvwFzybYr&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTE2NTg4NDIwODc3ODA4NywidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjYzLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=bcdafa70e6170259&_nc_vs=HBksFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HSHBKcHlFQS02NlZoM01HQU4xRXE0U0lwdFlmYnNwVEFRQUYVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HS3drYnlIV1N0VlA5djRDQUxaZFpDWS1XNVlyYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmzq3oobKXkgQVAigCQzMsF0BPorAgxJumGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=RIwskvP7GECzGCf5PwDV-w&_nc_zt=28&oh=00_Afc4QaBQ771L-kwxvvNTY5KmzRZQs6RgvHF-IRdf-yh2zw&oe=68F5BDF6",
    //         has_audio: false,
    //         accessibility_caption: null,
    //         video_view_count: 180117,
    //         video_play_count: 364639,
    //         product_type: "clips",
    //         video_duration: 63.271,
    //         clips_music_attribution_info: {
    //           artist_name: "fairytale mp3",
    //           song_name: "To Build A Home - Piano",
    //           uses_original_audio: false,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "1346466126019067",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "45274882639",
    //           username: "runna",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://scontent-ber1-1.cdninstagram.com/v/t51.2885-19/515368671_18074322308506640_4430541990677209637_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QEWbRiyNfe8G6_TUaH4nmIBD3SodhNEAJLc8zL1PnbhERATXWpNOvK-H90UiQvKOlw&_nc_ohc=FJspWQaX1TUQ7kNvwH3xXjO&_nc_gid=RIwskvP7GECzGCf5PwDV-w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcmbYo1qZAAqgRC40YqJ3Zx4x9Bc-VPLQVw8idAiQcZkg&oe=68F5C2F6&_nc_sid=d885a2",
    //           full_name: "Runna | Running Coaching App",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 650459,
    //           post_count: 1929,
    //         },
    //         taken_at: "2025-10-13T03:05:17.000Z",
    //         is_ad: false,
    //         like_count: 18619,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 99,
    //         comments: [
    //           {
    //             id: "18048740030649733",
    //             text: "🥹🥹🥹",
    //             owner: {
    //               id: "578290457",
    //               is_verified: true,
    //               profile_pic_url:
    //                 "https://scontent-ber1-1.cdninstagram.com/v/t51.2885-19/402445735_3007588586038035_3006215345847512580_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby41MTIuYzIifQ&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEWbRiyNfe8G6_TUaH4nmIBD3SodhNEAJLc8zL1PnbhERATXWpNOvK-H90UiQvKOlw&_nc_ohc=7ffTH_vdfS8Q7kNvwEuCUl_&_nc_gid=RIwskvP7GECzGCf5PwDV-w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfehSxBviBIUtZUQJ9wWloQkouwqpzpulm70s2mMHvgpyA&oe=68F5F508&_nc_sid=d885a2",
    //               username: "percelldugger",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T17:12:18.000Z",
    //           },
    //           {
    //             id: "18154779103402433",
    //             text: "Omg that 8 month baby bump was a jump scare! lol Wasn’t expecting it at all and what a super mom to run a marathon that pregnant🦸🏻‍♀️",
    //             owner: {
    //               id: "25438483",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://scontent-ber1-1.cdninstagram.com/v/t51.2885-19/473631464_597580923010335_7196891422291821381_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEWbRiyNfe8G6_TUaH4nmIBD3SodhNEAJLc8zL1PnbhERATXWpNOvK-H90UiQvKOlw&_nc_ohc=r_wTmCszOMsQ7kNvwEB9c-b&_nc_gid=RIwskvP7GECzGCf5PwDV-w&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcAxoHIIyNI93aE2IBXxWsBuPrOVEwYbJPl8EWD32Gibw&oe=68F5E848&_nc_sid=d885a2",
    //               username: "jiannamariel",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T16:52:24.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3743549735668126548",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DPzwqaBgZNU",
    //         url: "https://www.instagram.com/reel/DPzwqaBgZNU/",
    //         caption:
    //           "Still can’t get over race weekend! 2025 2XU Long Beach Marathon was truly epic 🔥 The runners, bikers, and community showed up the only way Long Beach does!",
    //         thumbnail_src:
    //           "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/564609078_786421130977224_783996240658698457_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QEtstWYdstXnFyslAoubCaZlzD0IY6obSapxGUje1LcslXBk1_NhfBoTVKo_p1c4Sc&_nc_ohc=p10fOQDgt9kQ7kNvwF2oBHf&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcFD8N8bLctXzZT9QOBOVdvTY_QI-P-FG0KqYN1bSIcXA&oe=68F5C6BF&_nc_sid=d885a2",
    //         display_url:
    //           "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-15/564609078_786421130977224_783996240658698457_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QEtstWYdstXnFyslAoubCaZlzD0IY6obSapxGUje1LcslXBk1_NhfBoTVKo_p1c4Sc&_nc_ohc=p10fOQDgt9kQ7kNvwF2oBHf&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AffS9hJk6vNdYbbrBjrAeLcgL0C3pGCHR33MixF6vhCNpw&oe=68F5C6BF&_nc_sid=d885a2",
    //         video_url:
    //           "https://scontent-iad3-1.cdninstagram.com/o1/v/t2/f2/m86/AQP_P5_ZEWOhcT3fccxWiD5Kc2xVGBJYSOtDhBSBai1oeVjxx2CzbCi-hbbM5CummEzKbg7BRAbgtFASoDH2-OSn-_vx2X6cpKSIJoE.mp4?_nc_cat=102&_nc_sid=5e9851&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_ohc=UHvnGR90URUQ7kNvwGdqiiw&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6NjkzMTc5ODk2NTc1MTIwLCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NjIsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=c0e71275480dc8a1&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC81RDQxMTBGMEZBNjQ1RjQ1NTgyRDYxM0ZFMEFCM0U4MF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HS29scENFUzhTeGxVbFVFQUxVWGxmRV9meU0yYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmoNKB2LCcuwIVAigCQzMsF0BPKfvnbItEGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&_nc_zt=28&oh=00_AfcPr2MFUVI-aN_cDlIYI2E7i9lqnsOYswOl1Pi0K8OS-Q&oe=68F1D20F",
    //         has_audio: false,
    //         accessibility_caption: null,
    //         video_view_count: 3769,
    //         video_play_count: 14847,
    //         product_type: "clips",
    //         video_duration: 62.328,
    //         clips_music_attribution_info: {
    //           artist_name: "longbeachmarathon",
    //           song_name: "Original audio",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "784747837801315",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "1821429291",
    //           username: "longbeachmarathon",
    //           is_verified: false,
    //           profile_pic_url:
    //             "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/559938259_18535714801053292_8028670286410762882_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QEtstWYdstXnFyslAoubCaZlzD0IY6obSapxGUje1LcslXBk1_NhfBoTVKo_p1c4Sc&_nc_ohc=O7Ia99faNDQQ7kNvwHaxUTO&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afc-jX4eGS7RmE_0Xtf_Zr4IZXQTBTJNtNqVzKqTgp_jTA&oe=68F5C5EF&_nc_sid=d885a2",
    //           full_name: "2XU Long Beach Marathon",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 28265,
    //           post_count: 1498,
    //         },
    //         taken_at: "2025-10-15T00:12:52.000Z",
    //         is_ad: false,
    //         like_count: 720,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 36,
    //         comments: [
    //           {
    //             id: "18096936784674971",
    //             text: "Such a great weekend!!",
    //             owner: {
    //               id: "5553038465",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://scontent-iad3-2.cdninstagram.com/v/t51.2885-19/323700076_745739286498402_4280807999626620465_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40NjYuYzIifQ&_nc_ht=scontent-iad3-2.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QEtstWYdstXnFyslAoubCaZlzD0IY6obSapxGUje1LcslXBk1_NhfBoTVKo_p1c4Sc&_nc_ohc=nEYlkdHTWu8Q7kNvwGwgr-q&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdGcYIKL85QjrERPbN6UIRlER8oYZU-mYrYYhFKMk4GBw&oe=68F5DE82&_nc_sid=d885a2",
    //               username: "janelauhomes",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T16:44:53.000Z",
    //           },
    //           {
    //             id: "18063647924591788",
    //             text: "A blast being the MC yelling out names of the awesome runners.",
    //             owner: {
    //               id: "41001942",
    //               is_verified: true,
    //               profile_pic_url:
    //                 "https://scontent-iad3-1.cdninstagram.com/v/t51.2885-19/44515937_2804621966229950_2403141911301849088_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40NDEuYzIifQ&_nc_ht=scontent-iad3-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2QEtstWYdstXnFyslAoubCaZlzD0IY6obSapxGUje1LcslXBk1_NhfBoTVKo_p1c4Sc&_nc_ohc=0gBqOSxoDroQ7kNvwFoA4Bd&_nc_gid=OgxAkhNs-cheN3iLRZZhCw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Affi6R1IJGy-51K0A4Tg3uT-MFKOf7Spc3gTU-7SDeEGdg&oe=68F5DAD4&_nc_sid=d885a2",
    //               username: "betovision",
    //             },
    //             like_count: 0,
    //             created_at: "2025-10-15T16:07:13.000Z",
    //           },
    //         ],
    //       },
    //       {
    //         id: "3699117831263378693",
    //         __typename: "XDTGraphVideo",
    //         shortcode: "DNV6BGaxF0F",
    //         url: "https://www.instagram.com/reel/DNV6BGaxF0F/",
    //         caption:
    //           "Did you know perfecting your running form can help you become a stronger, more efficient runner?\n\nOver time, you’ll start running with less effort meaning more pace targets hit on Runna, and more kudos coming your way on Strava 👊\n\nSave this video and let’s perfect that running form! \n\n#strava #runningform #runna #marathontraining #stravaxrunna",
    //         thumbnail_src:
    //           "https://instagram.fkul3-5.fna.fbcdn.net/v/t51.2885-15/530977447_24238418199177120_5738778586458432092_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fkul3-5.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QEtQPNBpen9uPqX3E4WzAsOjzLbPgAfo8LeHd6ezBVoz5Z-YZEvKlUuIavyX2ajCSw&_nc_ohc=kBIYVaEctXYQ7kNvwHoFmLg&_nc_gid=PW4LTJ720jU0-vzxlhC7ug&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeUWnrECcysZQ0kDK1bqat1OJWcB0S5FQSB_PlM_otr0A&oe=68F5D650&_nc_sid=d885a2",
    //         display_url:
    //           "https://instagram.fkul3-5.fna.fbcdn.net/v/t51.2885-15/530977447_24238418199177120_5738778586458432092_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fkul3-5.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QEtQPNBpen9uPqX3E4WzAsOjzLbPgAfo8LeHd6ezBVoz5Z-YZEvKlUuIavyX2ajCSw&_nc_ohc=kBIYVaEctXYQ7kNvwHoFmLg&_nc_gid=PW4LTJ720jU0-vzxlhC7ug&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfcchFm7LHFc0lbY7EeCZ7qX1yR7iOxL8oGWBnBotfs4JA&oe=68F5D650&_nc_sid=d885a2",
    //         video_url:
    //           "https://instagram.fkul3-5.fna.fbcdn.net/o1/v/t2/f2/m86/AQN7cw2nnk0bJXafDMXe7Vnz3td3Rjgj7wvosxVAf1L-p2EagPaHUpBDriilvOg-eWj1gHsO4BV3YTXMI8kCEwRmL-s1l265ALKGH6g.mp4?_nc_cat=100&_nc_oc=AdnXiwYtcUJa-n8cOjf5jb8nQG65EWtqM_1IAGEynFQeYYswfCKcEpBQF3htXMgoa3g&_nc_sid=5e9851&_nc_ht=instagram.fkul3-5.fna.fbcdn.net&_nc_ohc=MEzjyWrU_m8Q7kNvwE3QA4W&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6NjY4ODAwMTY4ODA4MDgwLCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NjIsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=c5002011436d44&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC82MTRBNzBGNDUxRDIwRTI5REU1RTNGNDM3NzMzQzhBQV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HUDc5MHhfUUVBcDlYWDRFQUt6ZDZzTDFaRGhzYnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmoLrmx6WRsAIVAigCQzMsF0BPKPXCj1wpGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=PW4LTJ720jU0-vzxlhC7ug&_nc_zt=28&oh=00_AfdnkaygXlUgMUrgJNBuxHjHdQaTPe4bT6BTFSCJ-X4bwQ&oe=68F1F53D",
    //         has_audio: true,
    //         accessibility_caption: null,
    //         video_view_count: 97613,
    //         video_play_count: 306017,
    //         product_type: "clips",
    //         video_duration: 62.32,
    //         clips_music_attribution_info: {
    //           artist_name: "isaintjames",
    //           song_name: "Someday Soon",
    //           uses_original_audio: true,
    //           should_mute_audio: false,
    //           should_mute_audio_reason: "",
    //           audio_id: "467342335731489",
    //         },
    //         is_video: true,
    //         owner: {
    //           id: "45274882639",
    //           username: "runna",
    //           is_verified: true,
    //           profile_pic_url:
    //             "https://instagram.fkul3-3.fna.fbcdn.net/v/t51.2885-19/515368671_18074322308506640_4430541990677209637_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fkul3-3.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QEtQPNBpen9uPqX3E4WzAsOjzLbPgAfo8LeHd6ezBVoz5Z-YZEvKlUuIavyX2ajCSw&_nc_ohc=FJspWQaX1TUQ7kNvwGB5RUw&_nc_gid=PW4LTJ720jU0-vzxlhC7ug&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfdXC7_a9mCf7a3N7HKDH4qn9rUPxREuC3rgTdqTF1UGfQ&oe=68F5C2F6&_nc_sid=d885a2",
    //           full_name: "Runna | Running Coaching App",
    //           is_private: false,
    //           is_unpublished: false,
    //           follower_count: 650460,
    //           post_count: 1929,
    //         },
    //         taken_at: "2025-08-14T16:35:47.000Z",
    //         is_ad: false,
    //         like_count: 3869,
    //         is_affiliate: false,
    //         is_paid_partnership: false,
    //         location: null,
    //         comment_count: 32,
    //         comments: [
    //           {
    //             id: "17862323160466640",
    //             text: "We would be extremely excited to analyse Anya's running form - allowing our tech to study her gait and running form powered by science 🧡💙",
    //             owner: {
    //               id: "50543127377",
    //               is_verified: false,
    //               profile_pic_url:
    //                 "https://instagram.fkul3-5.fna.fbcdn.net/v/t51.2885-19/504397013_18022855640687378_7459781583261816266_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDI0LmMyIn0&_nc_ht=instagram.fkul3-5.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QEtQPNBpen9uPqX3E4WzAsOjzLbPgAfo8LeHd6ezBVoz5Z-YZEvKlUuIavyX2ajCSw&_nc_ohc=QlqMXoqTfoUQ7kNvwGkSfzQ&_nc_gid=PW4LTJ720jU0-vzxlhC7ug&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfeLcqNALYU4YG_suVOQ39rNBHeLZyCFQgxZDEhDTEAHXw&oe=68F5DD4F&_nc_sid=d885a2",
    //               username: "ochyapp",
    //             },
    //             like_count: 0,
    //             created_at: "2025-09-01T18:25:18.000Z",
    //           },
    //         ],
    //       },
    //     ],
    //   },
    // },
    {
      name: "Search Instagram",
      method: "GET",
      description:
        "Find Instagram accounts, hashtags, and places. Results may use a Google-indexed fallback; posts are not returned.",
      fullDescription:
        "This route first tries Instagram's anonymous native search. If that fails, it uses Google-indexed public results and returns source: google. Users, hashtags, places, and keyword suggestions depend on the query and available source; any of these arrays can be empty. In the Google fallback, native user IDs, verification status, and profile photos are null, and rank_token is null. The response fields are returned at the top level, not inside data. The example is a live Google-fallback response with an illustrative credit balance. It returns one page and does not return posts. For Instagram-curated topic posts, use /v1/instagram/search/popular. For profile-only results, use /v1/instagram/search/profiles.",
      path: "/v1/instagram/search",
      params: [
        {
          name: "query",
          type: "string",
          required: true,
          description: "Username, hashtag, place, or keyword to search for.",
          fullDescription: "The username, hashtag, place, or keyword to search for.",
          placeholder: "nike",
        },
      ],
      sampleResponse: {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "query": "nike",
        "users": [
          {
            "position": 0,
            "id": null,
            "username": "nike",
            "full_name": "Nike",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nike/"
          },
          {
            "position": 1,
            "id": null,
            "username": "nikewomen",
            "full_name": "Nike Women",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikewomen/"
          },
          {
            "position": 2,
            "id": null,
            "username": "nikerunning",
            "full_name": "Nike Running",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikerunning/"
          },
          {
            "position": 3,
            "id": null,
            "username": "nikebasketball",
            "full_name": "Nike Basketball",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikebasketball/"
          },
          {
            "position": 4,
            "id": null,
            "username": "nikesportswear",
            "full_name": "nsw",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikesportswear/"
          },
          {
            "position": 5,
            "id": null,
            "username": "nikenyc",
            "full_name": "NikeNYC",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikenyc/"
          },
          {
            "position": 6,
            "id": null,
            "username": "nikefootball",
            "full_name": "Nike Football",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikefootball/"
          },
          {
            "position": 7,
            "id": null,
            "username": "nikela",
            "full_name": "Nike LA",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikela/"
          },
          {
            "position": 8,
            "id": null,
            "username": "nikesb",
            "full_name": "Nike Skateboarding",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikesb/"
          },
          {
            "position": 9,
            "id": null,
            "username": "sneakernews",
            "full_name": "Sneaker News",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/sneakernews/"
          },
          {
            "position": 10,
            "id": null,
            "username": "nikegeorgetown",
            "full_name": "Nike Georgetown",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikegeorgetown/"
          },
          {
            "position": 11,
            "id": null,
            "username": "nikechicago",
            "full_name": null,
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/nikechicago/"
          },
          {
            "position": 13,
            "id": null,
            "username": "ilovewhq",
            "full_name": "WHQ",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/ilovewhq/"
          },
          {
            "position": 14,
            "id": null,
            "username": "official_nike_usa",
            "full_name": "OFFICIAL NIKE USA",
            "is_verified": null,
            "profile_pic_url": null,
            "url": "https://www.instagram.com/official_nike_usa/"
          }
        ],
        "hashtags": [],
        "places": [
          {
            "position": 12,
            "id": "846210479",
            "name": "Nike Outlet San Leandro on Instagram • Photos and Videos",
            "title": "Nike Outlet San Leandro on Instagram • Photos and Videos",
            "subtitle": null,
            "facebook_places_id": null,
            "url": "https://www.instagram.com/explore/locations/846210479/"
          }
        ],
        "keywords": [],
        "rank_token": null,
        "source": "google"
      },
    },
    {
      name: "Popular Search",
      method: "GET",
      description:
        "Explore an Instagram topic with its description, sources, suggested terms, media count, and paginated posts.",
      fullDescription:
        "Use this to explore an Instagram topic and the posts Instagram curates for it. It scrapes the public /popular/{query} page without requiring an Instagram login. The first page returns the topic title, media count when Instagram supplies it, Instagram's generated description and sources, suggested terms, and posts. total_media_count is null when Instagram does not expose a count. When Instagram exposes pagination, the response also includes an opaque cursor; pass it with the same query to fetch more posts. Later pages return query, posts, cursor, and has_more only. For an exact hashtag through Google-indexed results, use /v1/instagram/search/hashtag. For reels only, use /v2/instagram/reels/search. Each successful request costs 1 credit.",
      path: "/v1/instagram/search/popular",
      params: [
        {
          name: "query",
          type: "string",
          required: true,
          description: "Topic to search for.",
          fullDescription: "The Popular topic to search for.",
          placeholder: "basketball",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description:
            "Pass the previous response's cursor with the same query for the next page.",
          fullDescription: "The opaque cursor returned by the previous response. Use it with the same query to fetch the next page of posts.",
          placeholder: "opaque-cursor-from-response",
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 99,
        credits_charged: 1,
        query: "basketball",
        title: "Basketball",
        total_media_count: 8800000,
        description: {
          plain_text:
            "James Naismith invented basketball in December 1891 in Springfield, Massachusetts as an indoor winter activity.",
          source_uris: [
            "https://en.wikipedia.org/wiki/Outline_of_basketball",
          ],
          linked_terms: [],
        },
        suggested_terms: [
          "the tallest basketball player",
          "thats my man basketball",
          "jason williams basketball player",
        ],
        posts: [
          {
            id: "POLARIS_3892957342260916992",
            shortcode: "DYGkBO3NfMA",
            url: "https://www.instagram.com/reel/DYGkBO3NfMA/",
            type: "reel",
            caption: "😂😂 #meta #pov #hooper #basketball",
            display_url: "https://instagram.example.com/basketball-cover.jpg",
            video_url: "https://instagram.example.com/basketball-video.mp4",
            play_count: 11993988,
            owner: {
              id: "17841409679275910",
              username: "lukaceo",
              is_verified: false,
              profile_pic_url:
                "https://instagram.example.com/lukaceo-profile.jpg",
            },
          },
        ],
        cursor: "opaque-cursor-from-response",
        has_more: true,
      },
    },
    {
      name: "Search Hashtag Posts",
      method: "GET",
      description:
        "Find Google-indexed public posts by exact hashtag, with date filters and pagination. Results are best-effort, not a complete hashtag feed.",
      fullDescription:
        "Use this when you know the exact hashtag and want Google-indexed public Instagram posts or reels, optional date filters, and pagination. It returns post details such as caption, engagement, owner, and post time. Results are best-effort and not a complete Instagram-native hashtag feed. For an Instagram-curated topic page with generated context and suggested terms, use /v1/instagram/search/popular. Pass media_type=reels to only return reels. Cursors are limited to pages 1 through 11; cursor 12 or greater returns a 400 response.",
      path: "/v1/instagram/search/hashtag",
      params: [
        {
          name: "hashtag",
          type: "string",
          required: true,
          description: "Hashtag to search for, with or without #.",
          fullDescription: "The hashtag to search for. Include or omit the #.",
          placeholder: "makeup",
        },
        {
          name: "language",
          type: "string",
          required: false,
          description: "Two-letter language code, like es for Spanish. Filters indexed pages, not spoken audio.",
          fullDescription: "Supported two-letter language code, like es for Spanish, en for English, or fr for French. Case-insensitive. Filters by the language of the indexed page, not the post's spoken audio. Omit to search across languages.",
          placeholder: "es",
        },
        {
          name: "region",
          type: "string",
          required: false,
          description: "Two-letter country code, like MX for Mexico. Defaults to US. Changes ranking, not where creators are based.",
          fullDescription: "Two-letter country code, like MX for Mexico. Case-insensitive and defaults to US. Favors results for that country without restricting results to it.",
          placeholder: "MX",
        },
        {
          name: "date_posted",
          type: "select",
          required: false,
          description: "Date window for Google-indexed posts.",
          fullDescription: "Only return Google-indexed posts found in this relative window.",
          options: ["last-hour", "last-day", "last-week", "last-month", "last-year"],
          placeholder: "last-week",
        },
        {
          name: "media_type",
          type: "select",
          required: false,
          description: "Use all for posts and reels, or reels for reels only. Defaults to all.",
          fullDescription: "Use all to search public posts and reels, or reels to only return reels. Defaults to all.",
          options: ["all", "reels"],
          placeholder: "all",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description: "Next Google results page number from the previous response. Maximum 11; 12 or greater returns HTTP 400.",
          fullDescription: "The cursor returned by the previous response. Keep the same hashtag and filters. It is the next Google results page number and cannot exceed 11; cursor 12 or greater returns a 400 response.",
          placeholder: "2",
        },
      ],
      sampleResponse: {
        "success": true,
        "credits_remaining": 49997308058,
        "hashtag": "funnydogs",
        "media_type": "all",
        "posts": [
          {
            "id": "3714950709444987377",
            "__typename": "XDTGraphVideo",
            "shortcode": "DOOJ_zSjcnx",
            "url": "https://www.instagram.com/reel/DOOJ_zSjcnx/",
            "caption": "Well we tried to be subtle…  #funnydogs #funny #whiteboxer #australianshepherd",
            "thumbnail_src": "https://scontent-ord5-2.cdninstagram.com/v/t51.82787-15/542212527_18130644664455761_8262846918103190683_n.jpg?stp=c0.509.1312.1312a_dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=eV6SPEh2O88Q7kNvwHcNeFx&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af6BLCF7O_laTkSuoqn5Ebg8ZWg57JkaXtBAb6nH0KapPg&oe=6A1D1BB2&_nc_sid=d885a2",
            "display_url": "https://scontent-ord5-2.cdninstagram.com/v/t51.82787-15/542212527_18130644664455761_8262846918103190683_n.jpg?stp=dst-jpg_e35_p1080x1080_sh2.08_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=eV6SPEh2O88Q7kNvwHcNeFx&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af6TdnB6cfe_BkRBRYP65isRGJfDrp2evUQY9O_ReUHv2g&oe=6A1D1BB2&_nc_sid=d885a2",
            "video_url": "https://scontent-ord5-2.cdninstagram.com/o1/v/t2/f2/m86/AQNG_gCzevxl8xiNB2lVRlcV8c3o3r2ZyeLeWfaY4eaHdyRX3_Z1mty2jrHuH5Z66vTC5SXrhmpdG5re9MNyf1jCtWVyPKAWQFQ037o.mp4?_nc_cat=104&_nc_sid=5e9851&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_ohc=ByTiQjuOr9wQ7kNvwGpBh0x&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTEyMDQ3OTIyMDA0MTUwMSwiYXNzZXRfYWdlX2RheXMiOjI2NCwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjY1LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=638842146c84456b&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC80QTQ2OURBNUJBQTE1RjdFODZFRjQxRThCOUU1RTNBOV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYRmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC83NDQ4NjQwMTg0MjI1MjdfODI5Mjc2OTQ2ODc2ODI3MDk4OC5tcDQVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmupyc3rzE_QMVAigCQzMsF0BQbul41P30GBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&_nc_ss=7a22e&_nc_zt=28&oh=00_Af6Z6PbM9b2RWG7EdCufc8MOp-pcmhJu3EMKtd_pzJaopw&oe=6A193955",
            "has_audio": false,
            "accessibility_caption": null,
            "product_type": "clips",
            "video_duration": 65.733,
            "clips_music_attribution_info": {
              "artist_name": "_layla_the_boxer",
              "song_name": "Original audio",
              "uses_original_audio": true,
              "should_mute_audio": false,
              "should_mute_audio_reason": "",
              "audio_id": "1303301604923923"
            },
            "is_video": true,
            "owner": {
              "id": "13582495760",
              "username": "_layla_the_boxer",
              "is_verified": true,
              "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-19/420493539_1460561894498614_4791883467164866946_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=aeHo4Q_mApIQ7kNvwERao4Z&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af4Fxb_M04AcFcB7JVo3PYiMVir3WS0vIloaPKB0igyV_g&oe=6A1D1119&_nc_sid=d885a2",
              "full_name": "Layla the Boxer",
              "is_private": false,
              "is_unpublished": false,
              "follower_count": 1369176,
              "post_count": 1184
            },
            "taken_at": "2025-09-05T12:51:42.000Z",
            "is_ad": false,
            "like_count": 35854,
            "is_affiliate": false,
            "is_paid_partnership": false,
            "location": null,
            "comment_count": 1263,
            "comments": [
              {
                "id": "18099897668494530",
                "text": "😂😅🤣😍❤️🥰",
                "owner": {
                  "id": "70821489119",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-19/466368394_545365701466258_2087161965910224562_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=JxQ38FoXdhsQ7kNvwH3PKC0&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af5bZb_HVbD8jFTK8i271c6IoeUyGR3iiKL-YVd-tFY_Yw&oe=6A1D05C8&_nc_sid=d885a2",
                  "username": "jesshman66"
                },
                "like_count": 0,
                "created_at": "2026-01-25T13:33:43.000Z"
              },
              {
                "id": "18081021119192490",
                "text": "😂😅🤣",
                "owner": {
                  "id": "70821489119",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-19/466368394_545365701466258_2087161965910224562_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=JxQ38FoXdhsQ7kNvwH3PKC0&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af5bZb_HVbD8jFTK8i271c6IoeUyGR3iiKL-YVd-tFY_Yw&oe=6A1D05C8&_nc_sid=d885a2",
                  "username": "jesshman66"
                },
                "like_count": 0,
                "created_at": "2026-01-25T13:32:42.000Z"
              },
              {
                "id": "18543588775048484",
                "text": "Oops",
                "owner": {
                  "id": "61728775369",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.82787-19/632320392_17955296577063370_7249001035299888189_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=GlpxwmfgMn8Q7kNvwF0Llcb&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af4-f8o-4LU4a4maMIaYUvnugXX9bMK5SmjinstTVYGp5w&oe=6A1D2431&_nc_sid=d885a2",
                  "username": "etpowell2023"
                },
                "like_count": 0,
                "created_at": "2025-12-03T17:34:22.000Z"
              },
              {
                "id": "17953613637044846",
                "text": "😂😢❤️❤️",
                "owner": {
                  "id": "44453156435",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/311002550_146881921386136_8689167053168803025_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40NjQuYzIifQ&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=XaBx4mMqWIwQ7kNvwEYPFt6&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af5CSI_SziSqI__klKZQanlPDEa_TfwvxDm7YHsm4SH3TA&oe=6A1D17CE&_nc_sid=d885a2",
                  "username": "diana.bratz"
                },
                "like_count": 0,
                "created_at": "2025-12-01T15:15:01.000Z"
              },
              {
                "id": "18089017520306476",
                "text": "Love that",
                "owner": {
                  "id": "2266437977",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-1.cdninstagram.com/v/t51.82787-19/708442229_18530758015077978_1014604784641213320_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-1.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=9d93spZzWysQ7kNvwHPCAd_&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af7c4xGuVQzHKu9mzm30Fxpglq097sUSoFMJ11-4bwv5zA&oe=6A1D05BE&_nc_sid=d885a2",
                  "username": "judyannebing"
                },
                "like_count": 0,
                "created_at": "2025-12-01T06:43:46.000Z"
              },
              {
                "id": "17922343059195859",
                "text": "😡😁😁🐾🐾🥩🥩🥩🥩",
                "owner": {
                  "id": "5748268152",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-19/125139336_282480699788902_3594035504402272669_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=MXsjZUyfW78Q7kNvwF7-eHM&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af4MyeAhhuDbqmN4wt-xy7SN-RM1y981ROpPx9VXlUhBNg&oe=6A1D1C5C&_nc_sid=d885a2",
                  "username": "gailtuite"
                },
                "like_count": 0,
                "created_at": "2025-12-01T01:28:37.000Z"
              },
              {
                "id": "18046057994470706",
                "text": "😁😁😁🥰😍",
                "owner": {
                  "id": "71841640424",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/573323465_1219825463302212_7278921664109726296_n.png?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xNTAuYzIifQ&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=hexn_7aa4p0Q7kNvwE8FMCU&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&ig_cache_key=YW5vbnltb3VzX3Byb2ZpbGVfcGlj.3-ccb7-5&oh=00_Af7hEW_phPZYl-hXJEjKwTyseZtQVOCdcds2oAwi0cQ6Cw&oe=6A1D082A&_nc_sid=d885a2",
                  "username": "tupas.melanie"
                },
                "like_count": 0,
                "created_at": "2025-11-30T20:58:17.000Z"
              },
              {
                "id": "18075871864997562",
                "text": "Too funny 😁 😂",
                "owner": {
                  "id": "53381022476",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/573323465_1219825463302212_7278921664109726296_n.png?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xNTAuYzIifQ&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=hexn_7aa4p0Q7kNvwE8FMCU&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&ig_cache_key=YW5vbnltb3VzX3Byb2ZpbGVfcGlj.3-ccb7-5&oh=00_Af7hEW_phPZYl-hXJEjKwTyseZtQVOCdcds2oAwi0cQ6Cw&oe=6A1D082A&_nc_sid=d885a2",
                  "username": "prippeyfl"
                },
                "like_count": 0,
                "created_at": "2025-11-30T02:58:27.000Z"
              },
              {
                "id": "18090057185305193",
                "text": "😂",
                "owner": {
                  "id": "50122450806",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/461084949_1086168772841450_7218580332697724474_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby43MDguYzIifQ&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=_VjGrN_cRZ0Q7kNvwFhF-E4&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af7zFGKBNfWVXiNIFlzF8iqfUUQz3ztICAwvYHV2hX6qdg&oe=6A1D1FAC&_nc_sid=d885a2",
                  "username": "celinelucielionbrung"
                },
                "like_count": 0,
                "created_at": "2025-11-29T14:05:33.000Z"
              },
              {
                "id": "17895465507359714",
                "text": "mom. 😂",
                "owner": {
                  "id": "4192077711",
                  "is_verified": false,
                  "profile_pic_url": "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-19/404902311_1943119516075270_9181257492114213009_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby43MjAuYzIifQ&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGAVcFN0K6MoOopK41K4dWjOeZZaT9xgOadaLiAbdnmQSVNlQgD_lz8yQLaXrtvYeY&_nc_ohc=x9zMUNHEONwQ7kNvwG7k0WF&_nc_gid=tAUZdiRnIdGjcNvGfTjMvg&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af5HS61BpfLdP79ugt3rbVE4G1QmiuFc8Xck0bblfBLrjQ&oe=6A1D2545&_nc_sid=d885a2",
                  "username": "reagan_jessie2"
                },
                "like_count": 0,
                "created_at": "2025-11-27T15:25:30.000Z"
              }
            ]
          },
          {
            "id": "3872317747799018814",
            "__typename": "XDTGraphVideo",
            "shortcode": "DW9PHmnAE0-",
            "url": "https://www.instagram.com/reel/DW9PHmnAE0-/",
            "caption": "Awkward dogs 😂\n#funny #funnyvideos #dog #funnydogs #doglife",
            "thumbnail_src": "https://scontent-mia3-3.cdninstagram.com/v/t51.82787-15/669861302_18022724897818474_8132568843415868798_n.jpg?stp=c0.420.1080.1080a_dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGLr70pzey70LQNKQXIREEyLdjnh13_PzKo938l9LAZheeL2LwLnThCM794AhgrWeU&_nc_ohc=FcIvH3o7naMQ7kNvwEFJFuX&_nc_gid=YD_Zc4FAN30v4fHL3lOgfw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af6xUnMG6c5RcO3MFatw4mo2YAqAW2OuTYjaFnt6D9oZDg&oe=6A1D1608&_nc_sid=d885a2",
            "display_url": "https://scontent-mia3-3.cdninstagram.com/v/t51.82787-15/669861302_18022724897818474_8132568843415868798_n.jpg?stp=dst-jpg_e15_fr_p1080x1080_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2gGLr70pzey70LQNKQXIREEyLdjnh13_PzKo938l9LAZheeL2LwLnThCM794AhgrWeU&_nc_ohc=FcIvH3o7naMQ7kNvwEFJFuX&_nc_gid=YD_Zc4FAN30v4fHL3lOgfw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af55J9PHHz0ORiKhvdWH_b4xgvdBM1d7uLJTTPnthCyNyA&oe=6A1D1608&_nc_sid=d885a2",
            "video_url": "https://scontent-mia3-3.cdninstagram.com/o1/v/t2/f2/m86/AQP-dJROb1RW6mt2HO6rqPKhUN-R0M9RSjgR90483nKJLqoM8VMl-0EDaym5Rs0T0lFFo4iSC5S5JroQMHi_LoU1Yh7MByctDUq2rHo.mp4?_nc_cat=109&_nc_sid=5e9851&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_ohc=jhHcKAQGJiwQ7kNvwGmCH4u&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTgwMjI3MjQ3NjI4MTg0NzQsImFzc2V0X2FnZV9kYXlzIjo0NywidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjg1LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=e040d8d00e2dc40b&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8wMzRDNzAxMEM2ODZDQUU1RUE4Q0JFMzJFRTEyMERBQl92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0YwNDIxOThBM0VBRDMzQTgxRDNGQzA2QUZCODNEQjhCX2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbU3vq10-SDQBUCKAJDMywXQFVZmZmZmZoYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=YD_Zc4FAN30v4fHL3lOgfw&_nc_ss=7a22e&_nc_zt=28&oh=00_Af4i9UTMzKBF1CWLsrCpPWFNBMny8wS91rv7XyzFvw24ng&oe=6A193ED6",
            "has_audio": true,
            "accessibility_caption": null,
            "product_type": "clips",
            "video_duration": 85.419,
            "clips_music_attribution_info": {
              "artist_name": "bewilderbugs",
              "song_name": "Original audio",
              "uses_original_audio": true,
              "should_mute_audio": false,
              "should_mute_audio_reason": "",
              "audio_id": "25524731720469958"
            },
            "is_video": true,
            "owner": {
              "id": "54596594473",
              "username": "bewilderbugs",
              "is_verified": false,
              "profile_pic_url": "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-19/297398358_152155457469266_4433368720732893271_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby44MDAuYzIifQ&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=102&_nc_oc=Q6cZ2gGLr70pzey70LQNKQXIREEyLdjnh13_PzKo938l9LAZheeL2LwLnThCM794AhgrWeU&_nc_ohc=z1b4i4Bosz0Q7kNvwFAePn_&_nc_gid=YD_Zc4FAN30v4fHL3lOgfw&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Af4Tb-1lJy7GBwjeMIo7Cu7jLWkbK7KwdDuZ5tyaWTGk7w&oe=6A1D387B&_nc_sid=d885a2",
              "full_name": "Adam Wilder",
              "is_private": false,
              "is_unpublished": false,
              "follower_count": 39617,
              "post_count": 922
            },
            "taken_at": "2026-04-10T15:51:47.000Z",
            "is_ad": false,
            "like_count": 15,
            "is_affiliate": false,
            "is_paid_partnership": false,
            "location": null,
            "comment_count": 0,
            "comments": []
          },
        ],
        "cursor": "2"
      },
    },
    {
      name: "Search Instagram Profiles",
      method: "GET",
      description:
        "Find ranked profiles with Instagram search, without Google. No pagination; extra details for the first 10 results are best-effort.",
      fullDescription:
        "Use this for Instagram-native profile lookup. It returns every account in Instagram's first ranked native result set, then performs bounded best-effort enrichment for the first 10 accounts to preserve the previous profile fields such as biography, bio links, account flags, and follower/following/media counts. Results after the first 10 retain native ID, username, full name, verification status, profile photo, and URL, while unavailable detail fields are null or empty. It does not search Google-indexed bios or captions, Google title/description fields are null, and pagination is not supported. For users, hashtags, places, and keyword suggestions together, use /v1/instagram/search.",
      path: "/v1/instagram/search/profiles",
      params: [
        {
          name: "query",
          type: "string",
          required: true,
          description: "Profile name or username to search for.",
          fullDescription: "The profile name or username to search for.",
          placeholder: "fitness coach",
        },
      ],
      sampleResponse: {
        "success": true,
        "credits_remaining": 49997308061,
        "query": "hormozi",
        "profiles": [
          {
            "id": "7547682342",
            "username": "hormozi",
            "full_name": "Alex Hormozi",
            "biography": null,
            "bio_links": [],
            "external_url": null,
            "is_private": null,
            "is_verified": true,
            "is_business_account": null,
            "is_professional_account": null,
            "category_name": null,
            "profile_pic_url": "https://scontent.cdninstagram.com/v/t51.82787-19/example.jpg",
            "follower_count": null,
            "following_count": null,
            "media_count": null,
            "url": "https://www.instagram.com/hormozi/",
            "matched_from": "profile",
            "google_title": null,
            "google_description": null
          },
        ],
        "cursor": null
      },
    },
    {
      name: "Search Reels",
      method: "GET",
      description:
        "Find Google-indexed reels by keyword, with language, country preference, and date filters. Results are best-effort, not a complete Instagram search.",
      fullDescription:
        "Find Google-indexed Instagram reels by keyword or phrase. Results are best-effort, not a complete Instagram search. For a custom date range, send both start_date and end_date in the same request. Reels must have an Instagram publication date within the range, inclusive in UTC. Google may miss reels it did not index with a matching date. Pages 1 through 11 are supported. Repeat the same query and filters when following next_page. A custom-range page with no matching reels returns an uncharged 404; if next_page is non-null, you can continue there. For Instagram-curated topic posts, use /v1/instagram/search/popular. For an exact hashtag across posts and reels, use /v1/instagram/search/hashtag.",
      path: "/v2/instagram/reels/search",
      params: [
        {
          name: "query",
          type: "string",
          required: true,
          description: "Keyword or Google-style query. Operators are best-effort.",
          fullDescription: "Keyword or Google-style query. You can use AND, OR, double quotes for a phrase, and - to exclude a word. Google interprets these against indexed pages; they are not strict caption or audio filters.",
          placeholder: "dogs",
        },
        {
          name: "language",
          type: "string",
          required: false,
          description: "Two-letter language code, like es for Spanish. Filters indexed pages, not spoken audio.",
          fullDescription: "Two-letter language code, like es for Spanish, en for English, or fr for French. Case-insensitive. Filters by the language of the indexed page, not the Reel's spoken audio. Omit to search across languages.",
          placeholder: "es",
        },
        {
          name: "region",
          type: "string",
          required: false,
          description: "Two-letter country code, like MX for Mexico. Defaults to US. Changes ranking, not where creators are based.",
          fullDescription: "Two-letter country code, like MX for Mexico. Case-insensitive and defaults to US. Favors results for that country without restricting results to it.",
          placeholder: "MX",
        },
        {
          name: "date_posted",
          type: "select",
          required: false,
          description: "Google-indexed date window. Hour/day filters are unsupported because indexing is unreliable for those windows.",
          fullDescription: "Google-indexed date window. Recent hour/day filters are not supported because Google does not index Instagram reels reliably enough in those windows.",
          options: ["last-week", "last-month", "last-year"],
          placeholder: "last-week",
        },
        {
          name: "start_date",
          type: "string",
          required: false,
          description: "First publication day (YYYY-MM-DD, inclusive UTC). Requires end_date. Do not combine with date_posted.",
          placeholder: "2026-10-01",
        },
        {
          name: "end_date",
          type: "string",
          required: false,
          description: "Last publication day (YYYY-MM-DD, inclusive UTC). Requires start_date. Do not combine with date_posted.",
          placeholder: "2026-10-30",
        },
        {
          name: "page",
          type: "number",
          required: false,
          description: "Page number, from 1 to 11. Page 12 or greater returns HTTP 400.",
          fullDescription: "The page number to return. Must be between 1 and 11; page 12 or greater returns a 400 response.",
          placeholder: 1,
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 33929349,
        reels: [
          {
            id: "3723045213787686915",
            __typename: "XDTGraphVideo",
            shortcode: "DOq6eV6iIgD",
            url: "https://www.instagram.com/reel/DOq6eV6iIgD/",
            caption:
              "Dogs are family 💙\n\nI met Rocco, a little rescue Chihuahua all the way from Mexico 🇲🇽🐾 \n\nHe’s looked after by a lovely lady who’s always had dogs, but when she lost her last one, she thought that was it, the loss is too painful to go through again. But babysitting Rocco gives her her “dog fix” and keeps her connected to the love only dogs can bring 🥰\n\nShe’s originally from Los Angeles, but now a New Yorker, and knows Central Park inside out from years of walking dogs there 🌳🐕 \n\nShe told me how dogs are family, and people who don’t love animals will never fully understand it, and I completely agree! ❤️\n\n#dogphotography #rescuedog #chihuahua #dogportrait #dogphotographer",
            thumbnail_src:
              "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-15/550186015_17890754136343371_4563383710172988045_n.jpg?stp=c0.280.720.720a_dst-jpg_e15_s640x640_tt6&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=d5Wmai9i7L0Q7kNvwH6u4n-&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfkaB2Nw4i5OiJscl0BtYIQRdenm5DyobWgTmjiq98BkcQ&oe=695A1764&_nc_sid=d885a2",
            display_url:
              "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-15/550186015_17890754136343371_4563383710172988045_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=d5Wmai9i7L0Q7kNvwH6u4n-&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AflECyxYDTLWJ-OPnPag49aqgx6CniLKmOaUAGMGXrkDxg&oe=695A1764&_nc_sid=d885a2",
            video_url:
              "https://scontent-sjc3-1.cdninstagram.com/o1/v/t2/f2/m86/AQPtJA5EnMaKK-MNttf3RtYeQCVd-RvC7-juqeJiRkM3tKOkES_-1_ejsPDHgHGZ-xl4in8i3l38K12FlyUWKsieKzs2fGzo1GYOYJI.mp4?_nc_cat=105&_nc_sid=5e9851&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_ohc=YBLRFw3fFXcQ7kNvwGKHSNS&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6Nzg4NjQ4MjQzNTUwNjIxLCJhc3NldF9hZ2VfZGF5cyI6MTA1LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6NzUsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=8331fe48c9c9d742&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC85NjQ3MjM4QTg3QjMzMzVCNEVBNDI2NEUzRTIyRTNBRV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRGFlcnlEbFRCTkhBbXdGQUk1d0lORGFpWEk3YnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmuubGpq_R5gIVAigCQzMsF0BS7MzMzMzNGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&_nc_zt=28&oh=00_Afnoz52f0MquXCMwfTVoxg7ArrUBU0IM-BhI13EbDc8qKg&oe=695618AE",
            has_audio: false,
            accessibility_caption: null,
            product_type: "clips",
            video_duration: 75.7,
            clips_music_attribution_info: {
              artist_name: "Oliver Max",
              song_name: "Smiling Heart",
              uses_original_audio: false,
              should_mute_audio: false,
              should_mute_audio_reason: "",
              audio_id: "1711608879787237",
            },
            is_video: true,
            owner: {
              id: "70127159370",
              username: "fetchmycamera_",
              is_verified: true,
              profile_pic_url:
                "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/464124732_886472936919742_2388131534569981752_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=zUH1QNaBCjYQ7kNvwEvfJoG&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afl7bOnEEqOQh9YqpKjOfS9Nly8_GgqVf-UHM2PXwEnrRQ&oe=695A1C46&_nc_sid=d885a2",
              full_name: "Mark | Dog Photographer & Storyteller",
              is_private: false,
              is_unpublished: false,
              follower_count: 188406,
              post_count: 117,
            },
            taken_at: "2025-09-16T16:56:45.000Z",
            is_ad: false,
            like_count: 3487,
            is_affiliate: false,
            is_paid_partnership: false,
            location: {
              id: "110103980565013",
              has_public_page: true,
              name: "Central Park, New York City",
              slug: "central-park-new-york-city",
              address_json:
                '{"street_address": "5th Avenue & 59th Street - Grand Army Plaza", "zip_code": "10019", "city_name": "New York, New York", "region_name": "", "country_code": "", "exact_city_match": false, "exact_region_match": false, "exact_country_match": false}',
            },
            comment_count: 90,
            comments: [
              {
                id: "17987217557879174",
                text: "😍",
                owner: {
                  id: "59201694781",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/487953757_1207254180975255_6791368254609466885_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby41ODkuYzIifQ&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=qE_Ww23SCnYQ7kNvwH_hlCD&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afn9DKpQeyNf-M17weq6PlGfa-TnjHbUWDOMSLsw-0Q3IQ&oe=695A2603&_nc_sid=d885a2",
                  username: "bslattt_official",
                },
                like_count: 0,
                created_at: "2025-11-14T17:34:59.000Z",
              },
              {
                id: "18074753483225024",
                text: "Lovely pics",
                owner: {
                  id: "332969663",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/554949297_18531189820041664_4077444049291310484_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=A3OnqeSVSq4Q7kNvwG6hfk7&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afn6SfsNofEYIwSWZPDTmIWFuEy2ViaUG6MUuWarBoo54w&oe=6959FCDF&_nc_sid=d885a2",
                  username: "anakaren.guadiana",
                },
                like_count: 0,
                created_at: "2025-11-12T18:01:18.000Z",
              },
              {
                id: "17866810455454997",
                text: "What a wonderful lady ❤️. Such wise words. A woman after my own heart.",
                owner: {
                  id: "343166110",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/524930565_18516345268062111_8839995770772822809_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=dmHtxaG47ZoQ7kNvwGBKLD2&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afm2KykJ1Ofdf8rC7aDV5O6TYVGwWRyCXmqJ23FYKQ-MBQ&oe=6959F6FE&_nc_sid=d885a2",
                  username: "deborah_stephens_crompton",
                },
                like_count: 0,
                created_at: "2025-09-27T08:28:48.000Z",
              },
              {
                id: "17883138888380853",
                text: "Awww gorgeous chap 😍",
                owner: {
                  id: "63909801834",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/472545516_1356529662375460_8780352590896022526_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=9j4FMZVtXkoQ7kNvwHSxdH8&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfmOwzgj-HJBkC0E17bKthyQAK5yhLUeBBv78aF2VJ6P-w&oe=6959F4D7&_nc_sid=d885a2",
                  username: "maliboy_drako",
                },
                like_count: 0,
                created_at: "2025-09-22T18:00:36.000Z",
              },
              {
                id: "18152016454394571",
                text: "You can tell how well Rocco and his “babysitter” get on. Lovely. 😍",
                owner: {
                  id: "568247601",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/11881764_883838191652973_1066130392_a.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xNTAuYzIifQ&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=109&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=cI5M36ecaG4Q7kNvwHzfZAp&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AflLkXgc7dXD8GsZZJzTc6X-3i4nj5ZSGvlWOHQPI-Ysew&oe=695A19BB&_nc_sid=d885a2",
                  username: "tigerknit",
                },
                like_count: 0,
                created_at: "2025-09-20T14:43:48.000Z",
              },
              {
                id: "17859725916498699",
                text: "😍😍😍❤️❤️❤️",
                owner: {
                  id: "69446179948",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/464229009_3950973158555271_7641150328511084297_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=nt04hlZw-ZwQ7kNvwGhXMmT&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfkvXRwq2ivSu-opLa6cBuQMCWssEfr4WP0ehl8CnC-g7Q&oe=6959FB81&_nc_sid=d885a2",
                  username: "kimdoc2024",
                },
                like_count: 0,
                created_at: "2025-09-19T17:05:46.000Z",
              },
              {
                id: "18057171713168922",
                text: "these always make me teary eyed i love them",
                owner: {
                  id: "266373974",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/574518009_18548013100005975_167805596992694220_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=Eo_NJklXn7wQ7kNvwFVZhkX&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnbyuPtMuT6yQ6vr_daA6TngWc-dMDpJaDUHz0vGvxTxg&oe=695A120B&_nc_sid=d885a2",
                  username: "actualsamclark_",
                },
                like_count: 0,
                created_at: "2025-09-19T06:41:51.000Z",
              },
              {
                id: "18322604848242047",
                text: "❤️❤️❤️",
                owner: {
                  id: "452338107",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/587799420_18546399214050108_8325887671263455332_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=AuTK2zL8PuoQ7kNvwGMgMt1&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnIgkTe1fDyYjliQHfWe4hl-_pjR-6kYsda4li9CH1z1Q&oe=695A1F02&_nc_sid=d885a2",
                  username: "belinda_leopold",
                },
                like_count: 0,
                created_at: "2025-09-18T22:43:02.000Z",
              },
              {
                id: "18060781244375740",
                text: "I’m loving the NYC content 😍",
                owner: {
                  id: "2031472702",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/527498070_18501982639064703_4788115371651095456_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QEgFUe8Hj_UR-Af4n8brIqO2O_yZfoRHnHjM_VSEqFgfOpJoZ-_uIv8BVvGuSnLWQw&_nc_ohc=B_jzsm_r8T8Q7kNvwEO-gC9&_nc_gid=rIrCBBTCedpkbi2BFdOeJA&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afm05gN_ZMBBmcFcKxjGanwd8u9ctLfpUvLvksiDV_uc6Q&oe=695A2B43&_nc_sid=d885a2",
                  username: "lola_and_luna_",
                },
                like_count: 0,
                created_at: "2025-09-18T21:03:56.000Z",
              },
            ],
          },
          {
            id: "3799150343414200124",
            __typename: "XDTGraphVideo",
            shortcode: "DS5SxvLgbc8",
            url: "https://www.instagram.com/reel/DS5SxvLgbc8/",
            caption:
              "2️⃣ DOGS AND POLITICS 🐶🇺🇸\nFrench Bulldog = Democrat\nGerman Shepherd = Republican\nGolden Retriever / Pitbull? Those sparked debate.\nWhat’s your dog, and how would they vote? ⬇️",
            thumbnail_src:
              "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-15/604209461_1376647970791095_4179842733545512464_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=103&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=cby4niI3XBAQ7kNvwFv0kQw&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afl2jNa19M-CHBlQ9-sO--HJUOTH11anHNE7OYsn0WHQ3A&oe=695A1EFD&_nc_sid=d885a2",
            display_url:
              "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-15/604209461_1376647970791095_4179842733545512464_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=103&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=cby4niI3XBAQ7kNvwFv0kQw&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AflThzMwrhmSqTkuwQ3l4heraaJGJzduJFMbEX4uLiZz7Q&oe=695A1EFD&_nc_sid=d885a2",
            video_url:
              "https://instagram.fjau2-1.fna.fbcdn.net/o1/v/t2/f2/m86/AQMGznAPGhcSD2V0mwaf-FG2EZJ2y8OO0-NaXzzePzZsktazCSmUBKiRUMQwRCs4f3hajvZe9J0kqn6tMNEoZkqIa3_3VORgBKZTaFY.mp4?_nc_cat=103&_nc_oc=AdlOjWBrhYJ5_tH_G0NgrsGmMwladCYG_uKMlWZpc3XjffSG1-N1Ql8PB5bibwJ1ghM&_nc_sid=5e9851&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_ohc=uji5XQuEMl4Q7kNvwHXgBf0&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNTc2LmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6NzA4OTMwMTEyMDExMDc2LCJhc3NldF9hZ2VfZGF5cyI6NywidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjc3LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=c8400c88801d2050&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9ENDQ2OEIwRjVCQUY0NjdFMkUxMkM5RjhERDdERTBBMV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HTlRSQXlUa2s5S3AxTThFQUh0NzhBU1gwZW9LYnN0VEFRQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmiO3595SxwgIVAigCQzMsF0BTSp--dsi0GBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&_nc_zt=28&oh=00_AfmLbRxcBwEdb3HYqfUn-rjQvS8bP26kMKK5fRC9ePBVAQ&oe=69563678",
            has_audio: true,
            accessibility_caption: null,
            product_type: "clips",
            video_duration: 77.166,
            clips_music_attribution_info: {
              artist_name: "willcainshow",
              song_name: "Original audio",
              uses_original_audio: true,
              should_mute_audio: false,
              should_mute_audio_reason: "",
              audio_id: "25386839960972383",
            },
            is_video: true,
            owner: {
              id: "64004767833",
              username: "willcainshow",
              is_verified: true,
              profile_pic_url:
                "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/508689390_17913306438135834_8700229121303504365_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby41NDAuYzIifQ&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=106&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=Od04MdYd-ycQ7kNvwGxF3L1&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfmC5K7ODnsEfWx09oV3dQlYYDPJjrMpB9mDW9ASi7vxFQ&oe=695A26A7&_nc_sid=d885a2",
              full_name: "The Will Cain Show",
              is_private: false,
              is_unpublished: false,
              follower_count: 205785,
              post_count: 3822,
            },
            taken_at: "2025-12-30T17:00:00.000Z",
            is_ad: false,
            like_count: 268,
            is_affiliate: false,
            is_paid_partnership: false,
            location: null,
            comment_count: 17,
            comments: [
              {
                id: "18033854393535474",
                text: "I have a Republican German shepherd, av Republican golden retriever, a Republican vizsla and finally, a Republican frenchie.  We’re doing that if you put a left leaning frenchie in a house full of Republican dogs, it overpowers the stupidity of the left and instills values and morals in the pup!",
                owner: {
                  id: "7425740617",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/321544713_693617342305190_7049648233024149810_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=KL1p5IvItQkQ7kNvwEii_fH&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfmFL0i8GP8acOBPoR5c0PAArVEX_mRnElGXRYc61tPhow&oe=6959F94F&_nc_sid=d885a2",
                  username: "fedupnangry",
                },
                like_count: 0,
                created_at: "2025-12-30T20:36:48.000Z",
              },
              {
                id: "18057426305329090",
                text: "All my dogs Vote Red!",
                owner: {
                  id: "2304949283",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/463462439_1255604142112928_3107783661554637385_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=E8rEIFdNwr0Q7kNvwG0cJxj&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afl9jYr4YOgrCNzjNWSq-swB2ld3Yp4P9CgpNufzGN3ayA&oe=695A1CA1&_nc_sid=d885a2",
                  username: "mom_of_3_gems",
                },
                like_count: 1,
                created_at: "2025-12-30T20:15:44.000Z",
              },
              {
                id: "18102344008783394",
                text: "Labrador Retriever is definitely 💯 a conservative.",
                owner: {
                  id: "35446185",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/425396800_1097484678243770_5192786739261098301_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=102&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=zsuXmC3LVQYQ7kNvwGU0gVL&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afl2NQiDsk2EsOuOeEkJ9KoG3fZQAhCJo5zpJSSslUeNnQ&oe=695A1660&_nc_sid=d885a2",
                  username: "buckeyelabguy",
                },
                like_count: 1,
                created_at: "2025-12-30T19:42:21.000Z",
              },
              {
                id: "18071882705374230",
                text: "Rottweiler = MAGA 🔴",
                owner: {
                  id: "9491967974",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/568101284_18196332691319975_1661623236367078088_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=111&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=nmuFD3Jb3fIQ7kNvwHrm6No&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfkOq3k5q0zKAjxx-sIqIw_rcwSHhmDw4Iclar_R1hBx0Q&oe=695A2846&_nc_sid=d885a2",
                  username: "ccmadeyoulook",
                },
                like_count: 0,
                created_at: "2025-12-30T19:11:42.000Z",
              },
              {
                id: "17979535709793108",
                text: "People with nothing to hide don’t obstruct transparency.",
                owner: {
                  id: "1099327637",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/562042340_18532890019063638_8470485432435545915_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42NDAuYzIifQ&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=106&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=wIcnl5osWu0Q7kNvwFb36-G&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnE8dv8QartCt9S_jp4qnlnLk75FgguuUIbbty2U0LNLA&oe=695A1157&_nc_sid=d885a2",
                  username: "dkk808",
                },
                like_count: 0,
                created_at: "2025-12-30T18:55:55.000Z",
              },
              {
                id: "17952740160050270",
                text: "Hilarious!!! I am in trouble with labradoodle and maltipoo!!😂😂😂😂",
                owner: {
                  id: "73245011966",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/483963987_914593470596396_8965457195650582634_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=eyfn8IYIu1gQ7kNvwF4LJAK&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afn933rwt6WJxDbFdb9mgSBBFBUfm9rkuyeXRFYXsl71xw&oe=695A26EE&_nc_sid=d885a2",
                  username: "dboo3126",
                },
                like_count: 0,
                created_at: "2025-12-30T18:46:36.000Z",
              },
              {
                id: "18089598245483114",
                text: "😂",
                owner: {
                  id: "7384108582",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/295012696_366014692276639_5444247960945039171_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42NDAuYzIifQ&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=yHx7IiLFIGAQ7kNvwEcqKXR&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfmTMr_uCkZwlh1B7yDmMWsclPEFSK8SxNy1KXRUtYulDg&oe=695A0E6B&_nc_sid=d885a2",
                  username: "maryjooswood",
                },
                like_count: 0,
                created_at: "2025-12-30T18:41:36.000Z",
              },
              {
                id: "17938570341105477",
                text: "My 2 basset girls are definitely red Republicans because my neighbors r democrats and they bark at them every chance they get! 🤣🇺🇸🚔💙",
                owner: {
                  id: "2306804903",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fjau2-1.fna.fbcdn.net/v/t51.2885-19/12317954_1632455770338108_826967708_a.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4zMDEuYzIifQ&_nc_ht=instagram.fjau2-1.fna.fbcdn.net&_nc_cat=100&_nc_oc=Q6cZ2QH4Utz8yVtz6KR9fbALNflTRTEMjIDzyH9whzhLJxbxTrnjHghi21qCGT-QvivLAqY&_nc_ohc=UUQNw-yEcDQQ7kNvwFCBHGu&_nc_gid=aUx3RrOXcjBr2cA8SlA4sQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnSWGF_cE2NxhyuezxauS9glTB-1599CvG-WzqyaLWHhQ&oe=695A0210&_nc_sid=d885a2",
                  username: "linn__k",
                },
                like_count: 2,
                created_at: "2025-12-30T18:22:12.000Z",
              },
            ],
          },
          {
            id: "3715654391585421188",
            __typename: "XDTGraphVideo",
            shortcode: "DOQp_uWkbeE",
            url: "https://www.instagram.com/reel/DOQp_uWkbeE/",
            caption:
              "#ad Me and adoptable dogs go together like dogs and peanut butter🥜 thank you @milkbone for helping us spoil Papi, who officially got ADOPTED from @nycacc! Head to the link in our bio to shop these Peanut Buttery Bites! #moredog",
            thumbnail_src:
              "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-15/543430905_620893700887069_8004056174035012052_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_tt6&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=3fxFLGLjFiIQ7kNvwGwC8BA&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afl4WW7TmAxkUtCKDn71HrDXPHQJ64r5NB1Pq42xEMcDbg&oe=6959F5D3&_nc_sid=d885a2",
            display_url:
              "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-15/543430905_620893700887069_8004056174035012052_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=101&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=3fxFLGLjFiIQ7kNvwGwC8BA&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afny9dMCJKkO9AgV2Ig68wVRT0JV_zCBiVAdtZdNmDMn6w&oe=6959F5D3&_nc_sid=d885a2",
            video_url:
              "https://scontent-sjc6-1.cdninstagram.com/o1/v/t2/f2/m86/AQONqqxKabff9BZRO7uaH5BXwMh8BXSlRwnMcLRLe5oqcqYkeSKi0MxuMJ8HZRDkT2y36sOu5bmYPEg8-CczNflliC4uhmdf1gElZ8Y.mp4?_nc_cat=104&_nc_sid=5e9851&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_ohc=3-ncb8NjkgEQ7kNvwHkyBCh&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MTkxNjY3MjEzNTc3ODE0MiwiYXNzZXRfYWdlX2RheXMiOjExNSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjU5LCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=49d2cb7a8533f053&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9ERDQxQjIwMzUxMTg0RjAxNjI5NDQ2QTI5RUE5NTA4OF92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYOnBhc3N0aHJvdWdoX2V2ZXJzdG9yZS9HRFRiWWlBai0yOXZXX0lEQUIzUkxUVTZwbnNaYnFfRUFBQUYVAgLIARIAKAAYABsCiAd1c2Vfb2lsATEScHJvZ3Jlc3NpdmVfcmVjaXBlATEVAAAmvL3unIDN5wYVAigCQzMsF0BNt2yLQ5WBGBJkYXNoX2Jhc2VsaW5lXzFfdjERAHX-B2XmnQEA&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&_nc_zt=28&oh=00_Afny6XlXH8a5lIeV7vyIgobLzhbCJOd3KcMZ-DYexwOUyg&oe=69562279",
            has_audio: true,
            accessibility_caption: null,
            product_type: "clips",
            video_duration: 59.433,
            clips_music_attribution_info: {
              artist_name: "simonsits",
              song_name: "Original audio",
              uses_original_audio: true,
              should_mute_audio: false,
              should_mute_audio_reason: "",
              audio_id: "1738897716755294",
            },
            is_video: true,
            owner: {
              id: "1641848927",
              username: "simonsits",
              is_verified: true,
              profile_pic_url:
                "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/515583778_18519810172056928_6230200083802793558_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=7rXvOMM41QkQ7kNvwGTnT37&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnNA5IAwKx5aFpeOEg2E1IYS4ORo79Uh1MbgaX0iYwODQ&oe=6959F85E&_nc_sid=d885a2",
              full_name: "Isabel Klee",
              is_private: false,
              is_unpublished: false,
              follower_count: 806365,
              post_count: 1826,
            },
            taken_at: "2025-09-06T12:10:04.000Z",
            is_ad: false,
            like_count: 16987,
            is_affiliate: false,
            is_paid_partnership: true,
            location: null,
            comment_count: 182,
            comments: [
              {
                id: "18105950377597307",
                text: "Any updates about papi?",
                owner: {
                  id: "60125641833",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/357998166_280971067933421_507467681038376014_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4yMTUuYzIifQ&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=GRuHL5J6fLIQ7kNvwEtKak-&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afm2FjOoUxej9w-wuaYNFs5KjE-8obxCn_l2EjHLEiW67w&oe=695A1FE8&_nc_sid=d885a2",
                  username: "drindy1891",
                },
                like_count: 0,
                created_at: "2025-10-05T04:14:17.000Z",
              },
              {
                id: "18069054086178295",
                text: "Boy is he cute!🥰",
                owner: {
                  id: "555354669",
                  is_verified: false,
                  profile_pic_url:
                    "https://instagram.fssa26-1.fna.fbcdn.net/v/t51.2885-19/573323465_1219825463302212_7278921664109726296_n.png?stp=dst-jpg_e0_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xNTAuYzIifQ&_nc_ht=instagram.fssa26-1.fna.fbcdn.net&_nc_cat=1&_nc_oc=Q6cZ2QHtkUwOM8koE4cmbsRtChZ_Fnj0mE87znNR9tKpvQBaJfXfnpiNce3zRQlIlivs_XYdiVSGghe9FuCjmJG4cRKd&_nc_ohc=C6XMqwZ-Vh8Q7kNvwEjhePU&_nc_gid=-HOTR_1Tyf1AGyiJ3DcJbg&edm=AA0lj5EBAAAA&ccb=7-5&ig_cache_key=YW5vbnltb3VzX3Byb2ZpbGVfcGlj.3-ccb7-5&oh=00_AflpsBlrlgPeSDJE2oWpWqKgodk5znVbC2CyTmVRYiBjLw&oe=695A226A&_nc_sid=0a490e",
                  username: "mbebeg",
                },
                like_count: 0,
                created_at: "2025-09-15T16:40:29.000Z",
              },
              {
                id: "18102147841614416",
                text: "@simonsits would you mind sharing Hershey at Sean Casey Animal Rescue in NYC? She has a really sad story. Tagged you in the reel 🫶🫶🫶",
                owner: {
                  id: "67524856210",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/572759091_17912312325248211_8780307218513566488_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby42MzAuYzIifQ&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=wpAWuV6VBNsQ7kNvwHVEVd6&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Aflx3lBRd6Y5M8-iSwjq89FEi-WtYDSuKIhrix_AWgMN8Q&oe=695A0E0B&_nc_sid=d885a2",
                  username: "rescueme_atl",
                },
                like_count: 0,
                created_at: "2025-09-08T23:42:01.000Z",
              },
              {
                id: "17898538257146818",
                text: "His ears are so cute!! Congrats on your new home, Papi 🥰",
                owner: {
                  id: "1265500700",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/244996814_150810653934904_2279369412918713642_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=sl2fP_gW8NAQ7kNvwGDxvu-&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afmx409Lo-NFVTRta-sUCbhAf8SSQtWgIa9OsWk1p_HkAA&oe=6959F57F&_nc_sid=d885a2",
                  username: "heyitskatie.e",
                },
                like_count: 0,
                created_at: "2025-09-07T11:55:01.000Z",
              },
              {
                id: "18083640358925103",
                text: "👏👏❤️❤️❤️",
                owner: {
                  id: "71894642295",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc6-1.cdninstagram.com/v/t51.2885-19/474098600_1373022294139844_1528652692046303515_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc6-1.cdninstagram.com&_nc_cat=108&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=qUVmux49V2oQ7kNvwH98btJ&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnLel00Wo8KSFiGb9yfEj2Zn_xFZuCYn6SLHkg0PpGPgA&oe=695A2502&_nc_sid=d885a2",
                  username: "da_world_is_beautiful_too",
                },
                like_count: 0,
                created_at: "2025-09-07T03:45:13.000Z",
              },
              {
                id: "18063522854596045",
                text: "😍🥲",
                owner: {
                  id: "240611235",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/186414075_308475200803522_3698779657429310264_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby45NTguYzIifQ&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=I1OoDzpWK-0Q7kNvwHLaHPN&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_AfnDqWBw27dei0SLBNXpmza5ENJ-qBfcYsK5LJHPSHgMFg&oe=6959FD44&_nc_sid=d885a2",
                  username: "darlene0413",
                },
                like_count: 0,
                created_at: "2025-09-07T02:56:34.000Z",
              },
              {
                id: "18040771241387901",
                text: "Such an adorable ad! I need to restock my milkbone stash - might need to try out the peanut butter ones for my doggie!",
                owner: {
                  id: "9015461",
                  is_verified: false,
                  profile_pic_url:
                    "https://scontent-sjc3-1.cdninstagram.com/v/t51.2885-19/448267585_1184470225922163_3510112024900250343_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_cat=103&_nc_oc=Q6cZ2QGdVADjQCL-XfXR1w-aABSRxYCm3ctHN_l2aCZVmIX26bAXwCEbJ-X-sD0Q_oq6m54&_nc_ohc=CWv0nI_NtgsQ7kNvwF9B_IN&_nc_gid=K2ngcS-IqRjRHUvD236sDQ&edm=ANTKIIoBAAAA&ccb=7-5&oh=00_Afnq2BAWJ03LX2naGiGh4w85BERCiOUrAha9MNJnJtVNpg&oe=6959F805&_nc_sid=d885a2",
                  username: "daisyann7",
                },
                like_count: 0,
                created_at: "2025-09-07T01:46:57.000Z",
              },
            ],
          },
        ],
      },
    },
    {
      name: "Get Reels By Audio Id",
      method: "GET",
      description:
        "Get public reels associated with an Instagram audio ID.",
      fullDescription:
        "Fetches the reels Instagram exposes for an audio page like instagram.com/reels/audio/{audio_id}/. Pass the audio_id from that URL. Use cursor from the previous response to request the next page when Instagram returns one.",
      path: "/v1/instagram/audio/reels",
      params: [
        {
          name: "audio_id",
          type: "string",
          required: true,
          description: "Audio ID from the Instagram audio page URL.",
          fullDescription: "The audio id from the Instagram audio page URL.",
          placeholder: "1392969992841787",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description: "Pass the previous response's cursor for the next page.",
          fullDescription: "Pagination cursor returned by Instagram from the previous response.",
          placeholder: "Gsbyq-aju4eF02y...",
        },
      ],
      sampleResponse: {
        "success": true,
        "credits_remaining": 49996450280,
        "reels": [
          {
            "gen_ai_chat_with_ai_cta_info": null,
            "collaborator_edit_eligibility": false,
            "number_of_qualities": 6,
            "related_ads_pivots_media_info": "USER_NOT_IN_TEST_GROUP",
            "is_artist_pick": false,
            "translated_langs_for_autodub": [],
            "subtype_name_for_REST__": "XDTClipsMedia",
            "is_eligible_for_poe": false,
            "original_lang_for_translations": "en",
            "eligible_insights_entrypoints": "NONE",
            "igbio_product": null,
            "hidden_likes_string_variant": -1,
            "is_social_ufi_disabled": false,
            "boost_unavailable_reason": null,
            "boost_unavailable_identifier": null,
            "boost_unavailable_reason_v2": [],
            "client_cache_key": "MzkxNDQ4MzYyNDQ0NjgzOTU0NQ==.3",
            "can_reply": false,
            "photo_of_you": false,
            "media_attributions_data": [],
            "can_view_more_preview_comments": false,
            "mezql_token": "",
            "has_tagged_users": false,
            "is_eligible_content_for_post_roll_ad": false,
            "is_cutout_sticker_allowed": false,
            "is_photo_comments_composer_enabled_for_author": false,
            "hide_view_all_comment_entrypoint": false,
            "has_liked": false,
            "is_organic_product_tagging_eligible": false,
            "view_state_item_type": 128,
            "video_sticker_locales": [],
            "is_paid_partnership": false,
            "is_in_profile_grid": false,
            "is_tagged_media_shared_to_viewer_profile_grid": false,
            "should_show_author_pog_for_tagged_media_shared_to_profile_grid": false,
            "inventory_source": "recommended_clips_chaining_model",
            "integrity_review_decision": "pending",
            "has_delayed_metadata": false,
            "filter_type": 0,
            "deleted_reason": 0,
            "device_timestamp": 1780862828857832,
            "is_reshare_of_text_post_app_media_in_ig": false,
            "timeline_pinned_user_ids": [],
            "is_open_to_public_submission": false,
            "profile_grid_control_enabled": false,
            "can_see_insights_as_brand": false,
            "media_reposter_bottomsheet_enabled": false,
            "coauthor_producer_can_see_organic_insights": false,
            "share_count_disabled": false,
            "is_visual_reply_commenter_notice_enabled": true,
            "should_request_ads": false,
            "subscribe_cta_visible": false,
            "sharing_friction_info": {
              "bloks_app_url": null,
              "sharing_friction_payload": null,
              "should_have_sharing_friction": false
            },
            "media_overlay_info": null,
            "fb_user_tags": {
              "in": []
            },
            "coauthor_producers": [],
            "cutout_sticker_info": [],
            "invited_coauthor_producers": [],
            "gen_ai_detection_method": {
              "detection_method": "NONE"
            },
            "comment_inform_treatment": {
              "should_have_inform_treatment": false,
              "text": "",
              "action_type": null,
              "url": null
            },
            "creative_config": null,
            "caption": {
              "strong_id__": "18003972137927139",
              "pk": "18003972137927139",
              "bit_flags": 0,
              "content_type": "comment",
              "created_at": 1780863179,
              "created_at_utc": 1780863179,
              "did_report_as_spam": false,
              "is_covered": false,
              "is_ranked_comment": false,
              "media_id": "3914483624446839545",
              "private_reply_status": 0,
              "share_enabled": false,
              "status": "Active",
              "text": "Thank you so much to the @rangers for having us out to throw the first pitch. Absolute bucket list item \n\n🎥 @derekhockemeyer \n\n#rangers #rockmusic #baseball #mlb",
              "type": 1,
              "user": {
                "strong_id__": "50380429276",
                "id": "50380429276",
                "pk": 50380429276,
                "pk_id": "50380429276",
                "username": "the_moonrocks",
                "full_name": "Dexter and The Moonrocks",
                "is_private": false,
                "is_verified": true,
                "profile_pic_id": "3596544531479280878_50380429276",
                "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.2885-19/486451888_876116764599836_2484139502902255595_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDAwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=3AKPMsLISg8Q7kNvwEqyLZS&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af9_QPU6gb7UXgbF-8oArHR3Sl88g02CcWe_rjkVHhRegg&oe=6A2D115C&_nc_sid=10d13b",
                "fbid_v2": "17841450318307553",
                "is_unpublished": false
              },
              "user_id": 50380429276
            },
            "music_metadata": null,
            "meta_ai_suggested_prompts": [],
            "user": {
              "is_embeds_disabled": false,
              "id": "50380429276",
              "pk": 50380429276,
              "pk_id": "50380429276",
              "strong_id__": "50380429276",
              "fbid_v2": "17841450318307553",
              "profile_pic_id": "3596544531479280878_50380429276",
              "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.2885-19/486451888_876116764599836_2484139502902255595_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDAwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=3AKPMsLISg8Q7kNvwEqyLZS&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af9_QPU6gb7UXgbF-8oArHR3Sl88g02CcWe_rjkVHhRegg&oe=6A2D115C&_nc_sid=10d13b",
              "eligible_for_text_app_activation_badge": false,
              "interop_messaging_user_fbid": "17851906964677277",
              "username": "the_moonrocks",
              "full_name": "Dexter and The Moonrocks",
              "is_private": false,
              "is_unpublished": false,
              "is_verified": true,
              "show_account_transparency_details": true,
              "transparency_product_enabled": false,
              "third_party_downloads_enabled": 1,
              "feed_post_reshare_disabled": false,
              "account_badges": [],
              "account_type": 3,
              "has_anonymous_profile_picture": false,
              "fan_club_info": {
                "autosave_to_exclusive_highlight": null,
                "connected_member_count": null,
                "fan_club_id": null,
                "fan_club_name": null,
                "fan_consideration_page_revamp_eligiblity": null,
                "has_enough_subscribers_for_ssc": null,
                "is_fan_club_gifting_eligible": null,
                "is_fan_club_referral_eligible": null,
                "subscriber_count": null,
                "has_created_ssc": null,
                "is_free_trial_eligible": null,
                "largest_public_bc_id": null,
                "should_show_playlists_in_profile_tab": null
              }
            },
            "clips_metadata": {
              "achievements_info": {
                "num_earned_achievements": null,
                "show_achievements": false
              },
              "additional_audio_info": {
                "additional_audio_username": null,
                "audio_reattribution_info": {
                  "should_allow_restore": false
                }
              },
              "asset_recommendation_info": null,
              "audio_ranking_info": {
                "best_audio_cluster_id": "1392969992841787"
              },
              "audio_type": "licensed_music",
              "branded_content_tag_info": {
                "can_add_tag": false
              },
              "clips_creation_entry_point": "feed",
              "content_appreciation_info": {
                "enabled": true,
                "entry_point_container": {
                  "comment": {
                    "action_type": "gifting"
                  },
                  "overflow": null,
                  "pill": {
                    "action_type": "gifting",
                    "priority": 1
                  }
                }
              },
              "contextual_highlight_info": null,
              "cutout_sticker_info": [],
              "disable_use_in_clips_client_cache": false,
              "featured_label": null,
              "is_fan_club_promo_video": null,
              "is_public_chat_welcome_video": false,
              "is_shared_to_fb": false,
              "mashup_info": {
                "can_toggle_mashups_allowed": false,
                "formatted_mashups_count": null,
                "has_been_mashed_up": false,
                "has_nonmimicable_additional_audio": false,
                "is_creator_requesting_mashup": false,
                "is_light_weight_check": true,
                "is_pivot_page_available": false,
                "is_light_weight_reuse_allowed_check": false,
                "is_reuse_allowed": false,
                "mashup_type": null,
                "mashups_allowed": false,
                "non_privacy_filtered_mashups_media_count": 0,
                "original_media": null,
                "privacy_filtered_mashups_media_count": null
              },
              "music_canonical_id": "18455463055100927",
              "music_info": {
                "music_asset_info": {
                  "allows_saving": false,
                  "artist_id": "318791467948898",
                  "audio_asset_id": "1655474642367036",
                  "audio_cluster_id": "1392969992841787",
                  "cover_artwork_thumbnail_uri": "https://scontent-bos5-1.xx.fbcdn.net/v/t39.30808-6/650332792_71060841314503_1416809917085791775_n.jpg?stp=dst-jpg_s168x128_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2f2557&_nc_ohc=nPTxUb7rZPUQ7kNvwGEs4zR&_nc_oc=AdrmbkQxsSMO4Rx1aiI5cZYpc6B3nD2bPqqeRveKVB-9NP2astJfuhYkSTdqS-9UqEE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-bos5-1.xx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7a20f&oh=00_Af_VBrgk1I7krwXYJ1QGlcUcctWs9p3-6cPUOmnlXjHhCQ&oe=6A2CF4CE",
                  "cover_artwork_uri": "https://scontent-bos5-1.xx.fbcdn.net/v/t39.30808-6/650332792_71060841314503_1416809917085791775_n.jpg?stp=dst-jpg_s261x260_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2f2557&_nc_ohc=nPTxUb7rZPUQ7kNvwGEs4zR&_nc_oc=AdrmbkQxsSMO4Rx1aiI5cZYpc6B3nD2bPqqeRveKVB-9NP2astJfuhYkSTdqS-9UqEE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-bos5-1.xx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7a20f&oh=00_Af9u_cA6sILr-aFzE0_Ko4cdGK-WT8leUFtCRDWxDH-8rw&oe=6A2CF4CE",
                  "dark_message": null,
                  "dash_manifest": null,
                  "display_artist": "Dexter and The Moonrocks",
                  "duration_in_ms": 217897,
                  "fast_start_progressive_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNlty8t4cP3Rq5yxfHtP_PoPO2pxMe6gh7PD8ha85O3RN4Nj-nQHLnRyUZmr2Aqi9lazeXNN_jutk3-vbuZPaj5.mp4?strext=1&_nc_cat=105&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=0ZYQDpcAGukQ7kNvwG99Idh&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&_nc_ss=7a20f&oh=00_Af-taeSVWSjiUVS0Yn3LbZMCfyh3gB0SlRx7cXsPKv2U2g&oe=6A2CE3D5",
                  "has_lyrics": false,
                  "highlight_start_times_in_ms": [59000, 109500, 44000],
                  "id": "1655474642367036",
                  "ig_username": "the_moonrocks",
                  "is_eligible_for_audio_effects": true,
                  "is_explicit": false,
                  "progressive_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNlty8t4cP3Rq5yxfHtP_PoPO2pxMe6gh7PD8ha85O3RN4Nj-nQHLnRyUZmr2Aqi9lazeXNN_jutk3-vbuZPaj5.mp4?strext=1&_nc_cat=105&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=0ZYQDpcAGukQ7kNvwG99Idh&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&_nc_ss=7a20f&oh=00_Af-taeSVWSjiUVS0Yn3LbZMCfyh3gB0SlRx7cXsPKv2U2g&oe=6A2CE3D5",
                  "reactive_audio_download_url": null,
                  "sanitized_title": null,
                  "subtitle": "",
                  "title": "Freakin’ Out",
                  "spotify_track_metadata": null,
                  "lyrics": null,
                  "song_monetization_info": null,
                  "licensed_music_subtype": "DEFAULT",
                  "is_eligible_for_vinyl_sticker": false,
                  "web_30s_preview_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNJXvbeaJen3t4kfNe5DHW1PGPqDEzS7O3GuXnWuuGTDobzQc1cfTLeb8362d2F34mq2GBbvFZHzX6imv-Zxtj8.mp4?strext=1&_nc_cat=111&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=-qwRe0jKEBkQ7kNvwGkqE67&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ss=7a20f&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&oh=00_Af8Uh5Atfr_g51m4GsSV7QmVvq0uRP1IQ1OGLfbmdPsUJg&oe=6A2D12DB"
                },
                "music_consumption_info": {
                  "allow_media_creation_with_music": false,
                  "audio_asset_start_time_in_ms": 155500,
                  "derived_content_start_time_in_composition_in_ms": null,
                  "display_labels": null,
                  "audio_filter_infos": [],
                  "audio_muting_info": {
                    "allow_audio_editing": false,
                    "mute_audio": false,
                    "mute_reason_str": "",
                    "show_muted_audio_toast": false
                  },
                  "contains_lyrics": null,
                  "derived_content_id": null,
                  "ig_artist": {
                    "strong_id__": "50380429276",
                    "id": "50380429276",
                    "full_name": "Dexter and The Moonrocks",
                    "is_private": false,
                    "is_verified": true,
                    "pk": 50380429276,
                    "pk_id": "50380429276",
                    "profile_pic_id": "3596544531479280878_50380429276",
                    "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.2885-19/486451888_876116764599836_2484139502902255595_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDAwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=3AKPMsLISg8Q7kNvwEqyLZS&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af9_QPU6gb7UXgbF-8oArHR3Sl88g02CcWe_rjkVHhRegg&oe=6A2D115C&_nc_sid=10d13b",
                    "username": "the_moonrocks"
                  },
                  "is_bookmarked": false,
                  "is_trending_in_clips": true,
                  "overlap_duration_in_ms": 30000,
                  "placeholder_profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.12442-15/43985629_311105916145351_58064759811405776_n.jpg?_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=SlIu03LaJRcQ7kNvwEmBEgx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUAAAAA&ccb=7-5&oh=00_Af-tDtQphNDB6gjPndM-HI6TrVRjd1LZ6mJl1F4ctLr50g&oe=6A2D013D&_nc_sid=10d13b",
                  "should_allow_music_editing": false,
                  "should_mute_audio": false,
                  "should_mute_audio_reason": "",
                  "should_render_soundwave": false,
                  "trend_rank": null,
                  "previous_trend_rank": null
                }
              },
              "nux_info": null,
              "original_sound_info": null,
              "originality_info": null,
              "professional_clips_upsell_type": 0,
              "show_achievements": false,
              "reels_on_the_rise_info": null,
              "reusable_text_attribute_string": null,
              "reusable_text_info": null,
              "shopping_info": null,
              "template_info": null,
              "viewer_interaction_settings": null
            },
            "id": "3914483624446839545_50380429276",
            "strong_id__": "3914483624446839545_50380429276",
            "pk": "3914483624446839545",
            "fbid": "18003971210927139",
            "media_type": 2,
            "like_and_view_counts_disabled": false,
            "code": "DZTCh3aPMr5",
            "taken_at": 1780862943,
            "product_type": "clips",
            "caption_is_edited": true,
            "can_viewer_reshare": true,
            "can_viewer_save": true,
            "comment_count": 121,
            "are_remixes_crosspostable": true,
            "video_versions": [
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQOGLJxmYlSItzvuJWTmTE6GeF4lsAdDGFMbQ0Twjb94gD4vUyObNmSHG6bml937oZnJrLKX-9ByZ5DHuzCAVt11ZH8YBfJC0JWfXHs.mp4?_nc_cat=108&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=VtHMjdRHADsQ7kNvwF8NAld&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6OTM3MjMwOTM5MzU5ODY2LCJhc3NldF9hZ2VfZGF5cyI6MSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjMwLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=d0fb3e3e71a6f5c9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9ENTQzODc1Q0I5NTU4MzZGMThDRkM1Qjg0NzI0OUZBMl92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0FENDQzRUM2NEJDNzcyQzY5NDE0NEM3OEFBNEVFMzk5X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACb0qbTTgpqqAxUCKAJDMywXQD71P3ztkWgYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af86p9gyqJtDsQCzujuJCr6KuJVQjAxSRBUO1p35jieb_A&oe=6A291B95",
                "height": 1280,
                "width": 720,
                "type": 101,
                "id": "2075839049633029v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 874348
              },
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQOGLJxmYlSItzvuJWTmTE6GeF4lsAdDGFMbQ0Twjb94gD4vUyObNmSHG6bml937oZnJrLKX-9ByZ5DHuzCAVt11ZH8YBfJC0JWfXHs.mp4?_nc_cat=108&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=VtHMjdRHADsQ7kNvwF8NAld&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6OTM3MjMwOTM5MzU5ODY2LCJhc3NldF9hZ2VfZGF5cyI6MSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjMwLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=d0fb3e3e71a6f5c9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9ENTQzODc1Q0I5NTU4MzZGMThDRkM1Qjg0NzI0OUZBMl92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0FENDQzRUM2NEJDNzcyQzY5NDE0NEM3OEFBNEVFMzk5X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACb0qbTTgpqqAxUCKAJDMywXQD71P3ztkWgYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af86p9gyqJtDsQCzujuJCr6KuJVQjAxSRBUO1p35jieb_A&oe=6A291B95",
                "height": 1280,
                "width": 720,
                "type": 102,
                "id": "2075839049633029v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 874348
              },
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQOGLJxmYlSItzvuJWTmTE6GeF4lsAdDGFMbQ0Twjb94gD4vUyObNmSHG6bml937oZnJrLKX-9ByZ5DHuzCAVt11ZH8YBfJC0JWfXHs.mp4?_nc_cat=108&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=VtHMjdRHADsQ7kNvwF8NAld&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6OTM3MjMwOTM5MzU5ODY2LCJhc3NldF9hZ2VfZGF5cyI6MSwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjMwLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=d0fb3e3e71a6f5c9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC9ENTQzODc1Q0I5NTU4MzZGMThDRkM1Qjg0NzI0OUZBMl92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyL0FENDQzRUM2NEJDNzcyQzY5NDE0NEM3OEFBNEVFMzk5X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACb0qbTTgpqqAxUCKAJDMywXQD71P3ztkWgYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af86p9gyqJtDsQCzujuJCr6KuJVQjAxSRBUO1p35jieb_A&oe=6A291B95",
                "height": 1280,
                "width": 720,
                "type": 103,
                "id": "2075839049633029v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 874348
              }
            ],
            "image_versions2": {
              "candidates": [
                {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-7yvBgX7dgv9Hr8a_e4w4m-6baxzL6O9vAR4g7FCB51Q&oe=6A2CEEC4",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 852,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=dst-jpg_e15_p480x480_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af8xHxQnYHpGuNah4V3rk2KC7tB-8Bg7VvQE5hFitVn4FA&oe=6A2CEEC4",
                  "width": 480
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 568,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=dst-jpg_e15_p320x320_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af8B6CEWZlngZbDJK8pVZvIYVPrDNEH1ieAOVA3JzVfEHw&oe=6A2CEEC4",
                  "width": 320
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 426,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=dst-jpg_e15_p240x240_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-H4ioG-czY22HtgARU4MAC4rurLtXdZzGWqM7lkDEJTg&oe=6A2CEEC4",
                  "width": 240
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_dJzZ7gb8bHGzkl8ABxru3IHyT20byFwl6d63XZWNdLw&oe=6A2CEEC4",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_dJzZ7gb8bHGzkl8ABxru3IHyT20byFwl6d63XZWNdLw&oe=6A2CEEC4",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_dJzZ7gb8bHGzkl8ABxru3IHyT20byFwl6d63XZWNdLw&oe=6A2CEEC4",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 480,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s480x480_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_RSUUg8R14ujeIYdIEHucV38N-iZKQiM4AMR0pZBQrjw&oe=6A2CEEC4",
                  "width": 480
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 320,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s320x320_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-0TMz9BkKJ2wEicTlTGQuVpL0xLrzfIHYXn-lA-U-V7g&oe=6A2CEEC4",
                  "width": 320
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 240,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s240x240_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_cU4sXQgIIjQ_mrLstWCRo7qDuEQRR2Lsjg5gEYu_ZHw&oe=6A2CEEC4",
                  "width": 240
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 150,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719150226_27489725720657752_5945269205704640767_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s150x150_tt6&_nc_cat=103&ig_cache_key=MzkxNDQ4MzYyNDQ0NjgzOTU0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=YsjbeqoIlyIQ7kNvwG4yguV&_nc_oc=AdqP5h5UJ6Kk9KASXyBG0uFMcfSgn6jN1fZAbONRrv2xm_XauNoZ8t2eS8N1LCx8D8c&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af84V8s_Kd5n5xL9reRBB-PYqbghjhD3s7QHA_Ce2gAhtQ&oe=6A2CEEC4",
                  "width": 150
                }
              ],
              "additional_candidates": {
                "first_frame": {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/720049395_2200373580753187_8434766665708624590_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=111&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fYWRkaXRpb25hbF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=-k4KWqs4qJUQ7kNvwHHtR92&_nc_oc=AdodPhI3iMDbI-P3JXu3JXLpyqeS7wEERLo8aAB0XMO7D6v-DlIPj2VGlwpYBlOhv4U&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-Bol1OQ2bSlFr5Ev8aJ6vZVHQQKwI4mJhtY2i41uYxKQ&oe=6A2D02FC",
                  "width": 640
                },
                "igtv_first_frame": {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/720049395_2200373580753187_8434766665708624590_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=111&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fYWRkaXRpb25hbF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=-k4KWqs4qJUQ7kNvwHHtR92&_nc_oc=AdodPhI3iMDbI-P3JXu3JXLpyqeS7wEERLo8aAB0XMO7D6v-DlIPj2VGlwpYBlOhv4U&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-Bol1OQ2bSlFr5Ev8aJ6vZVHQQKwI4mJhtY2i41uYxKQ&oe=6A2D02FC",
                  "width": 640
                },
                "smart_frame": null
              },
              "scrubber_spritesheet_info_candidates": {
                "default": {
                  "sprite_urls": [
                    "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/719939421_982614911077420_7014871733430920682_n.jpg?_nc_cat=111&ccb=7-5&_nc_sid=efdbef&_nc_ohc=BnmNS3_UWBMQ7kNvwGsvBNv&_nc_oc=AdolU3DvhiwbPBNGZ3E9go6Qpqg4YEAW_VmwVwNi5_r95-mdjFXCmaxugz181YIO-LA&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af9E7tePOa73YroEspTO_PwuUO39y5nonHLkVn3bOd5qdg&oe=6A2CFE9D"
                  ],
                  "file_size_kb": 441,
                  "max_thumbnails_per_sprite": 105,
                  "rendered_width": 96,
                  "sprite_height": 1232,
                  "sprite_width": 1500,
                  "thumbnail_duration": 0.2948380952381,
                  "thumbnail_height": 176,
                  "thumbnail_width": 100,
                  "thumbnails_per_row": 15,
                  "total_thumbnail_num_per_sprite": 105,
                  "video_length": 30.958
                }
              },
              "smart_thumbnail_enabled": null
            },
            "has_audio": true,
            "like_count": 20308,
            "locations": [],
            "is_dash_eligible": 1,
            "is_unified_video": false,
            "enable_media_notes_production": false,
            "play_count": 293700,
            "fb_play_count": 58317,
            "ig_play_count": 235383,
            "is_third_party_downloads_eligible": true,
            "original_width": 1080,
            "original_height": 1920,
            "is_reuse_allowed": false,
            "has_shared_to_fb": 0,
            "has_privately_liked": false,
            "ig_media_sharing_disabled": false,
            "organic_tracking_token": "eyJ2ZXJzaW9uIjo2LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiQXc4U3NPanhycVJzc2ZzQkxXVTh1SkQzOTE0NDgzNjI0NDQ2ODM5NTQ1Iiwic2VydmVyX3Rva2VuIjoiMTc4MDk1MTYwMjQ4MnwzOTE0NDgzNjI0NDQ2ODM5NTQ1fDUwMzgwNDI5Mjc2fGEwOWFhNDBmMTY0YzMxNGI4NmYxNWJjMzI0NjM2MjA0ZDRlNTdjZTFkMDYwZTAzN2E4YTQ4NmRiZTJiNzk3NzQifSwic2lnbmF0dXJlIjoiIn0=",
            "has_views_fetching": true,
            "video_duration": 30.973,
            "is_post_live_clips_media": false,
            "is_quiet_post": false,
            "is_comments_gif_composer_enabled": false,
            "clips_tab_pinned_user_ids": []
          },
          {
            "gen_ai_chat_with_ai_cta_info": null,
            "collaborator_edit_eligibility": false,
            "number_of_qualities": 8,
            "related_ads_pivots_media_info": "USER_NOT_IN_TEST_GROUP",
            "is_artist_pick": false,
            "translated_langs_for_autodub": [],
            "subtype_name_for_REST__": "XDTClipsMedia",
            "is_eligible_for_poe": false,
            "original_lang_for_translations": "en",
            "eligible_insights_entrypoints": "NONE",
            "igbio_product": null,
            "hidden_likes_string_variant": -1,
            "is_social_ufi_disabled": false,
            "boost_unavailable_reason": null,
            "boost_unavailable_identifier": null,
            "boost_unavailable_reason_v2": [],
            "client_cache_key": "MzkwMjA1NTg2OTUwMDAzODgxMg==.3",
            "can_reply": false,
            "photo_of_you": false,
            "media_attributions_data": [],
            "media_ui_attributions_data": [],
            "can_view_more_preview_comments": false,
            "mezql_token": "",
            "has_tagged_users": true,
            "is_eligible_content_for_post_roll_ad": false,
            "is_cutout_sticker_allowed": false,
            "is_photo_comments_composer_enabled_for_author": false,
            "hide_view_all_comment_entrypoint": false,
            "has_liked": false,
            "is_organic_product_tagging_eligible": false,
            "view_state_item_type": 128,
            "video_sticker_locales": [],
            "is_paid_partnership": false,
            "is_in_profile_grid": false,
            "is_tagged_media_shared_to_viewer_profile_grid": false,
            "should_show_author_pog_for_tagged_media_shared_to_profile_grid": false,
            "inventory_source": "recommended_clips_chaining_model",
            "integrity_review_decision": "pending",
            "has_delayed_metadata": false,
            "filter_type": 0,
            "deleted_reason": 0,
            "device_timestamp": 1779381326284993,
            "is_reshare_of_text_post_app_media_in_ig": false,
            "timeline_pinned_user_ids": [],
            "is_open_to_public_submission": false,
            "profile_grid_control_enabled": false,
            "can_see_insights_as_brand": false,
            "media_reposter_bottomsheet_enabled": false,
            "coauthor_producer_can_see_organic_insights": false,
            "share_count_disabled": false,
            "is_visual_reply_commenter_notice_enabled": true,
            "should_request_ads": false,
            "subscribe_cta_visible": false,
            "sharing_friction_info": {
              "bloks_app_url": null,
              "sharing_friction_payload": null,
              "should_have_sharing_friction": false
            },
            "media_overlay_info": null,
            "fb_user_tags": {
              "in": []
            },
            "coauthor_producers": [],
            "cutout_sticker_info": [],
            "invited_coauthor_producers": [],
            "gen_ai_detection_method": {
              "detection_method": "NONE"
            },
            "comment_inform_treatment": {
              "should_have_inform_treatment": false,
              "text": "",
              "action_type": null,
              "url": null
            },
            "creative_config": null,
            "usertags": {
              "in": [
                {
                  "show_category_of_user": null,
                  "position": [0, 0],
                  "user": {
                    "strong_id__": "56368650774",
                    "id": "56368650774",
                    "full_name": "HolStrength Ambassador Family",
                    "has_onboarded_to_text_post_app": null,
                    "is_private": false,
                    "is_verified": false,
                    "pk": "56368650774",
                    "pk_id": "56368650774",
                    "profile_pic_id": "3734664878700714954_56368650774",
                    "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.82787-19/558461175_17979845180874775_4214481202619978092_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=kQUm3YHWp6YQ7kNvwHohp5b&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af9uFFWVDmcN81dbfs6yJr8OJSdkhblGcgmqzBvOFDNXgA&oe=6A2D16BC&_nc_sid=10d13b",
                    "username": "holstrengthambassadors"
                  }
                }
              ]
            },
            "caption": {
              "strong_id__": "18424855414192586",
              "pk": "18424855414192586",
              "bit_flags": 0,
              "content_type": "comment",
              "created_at": 1779382036,
              "created_at_utc": 1779382036,
              "did_report_as_spam": false,
              "is_covered": false,
              "is_ranked_comment": false,
              "media_id": "3902055869500038812",
              "private_reply_status": 0,
              "share_enabled": false,
              "status": "Active",
              "text": "Lord, strengthen me.\nWhen my mind drifts, bring it back to truth.\nBuild discipline in me, not for my glory, but for Yours.\nTeach me to rely on You in every rep, every step, every decision. Strip away my pride and replace it with purpose.\nIn everything I do, let it reflect You.\n\nIn Jesus name, Amen. \n\nGod bless, and stay decisive ✞\n\n#christian #poweredbyfaith #christiangym",
              "type": 1,
              "user": {
                "strong_id__": "40236340093",
                "id": "40236340093",
                "pk": 40236340093,
                "pk_id": "40236340093",
                "username": "holstrength",
                "full_name": "HolStrength | Christian Fitness Brand",
                "is_private": false,
                "is_verified": true,
                "profile_pic_id": "3811488077257478564_40236340093",
                "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.82787-19/616315488_18078603677340094_5061306177206384494_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=-yDqe4mus5EQ7kNvwHth2fK&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af8R2bVyO7834NfCFtbCJbsThAVQl7sULnxpUtiE3I3_Pg&oe=6A2D0271&_nc_sid=10d13b",
                "fbid_v2": "17841440202809542",
                "is_unpublished": false
              },
              "user_id": 40236340093
            },
            "music_metadata": null,
            "meta_ai_suggested_prompts": [],
            "user": {
              "is_embeds_disabled": false,
              "id": "40236340093",
              "pk": 40236340093,
              "pk_id": "40236340093",
              "strong_id__": "40236340093",
              "fbid_v2": "17841440202809542",
              "profile_pic_id": "3811488077257478564_40236340093",
              "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.82787-19/616315488_18078603677340094_5061306177206384494_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=-yDqe4mus5EQ7kNvwHth2fK&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af8R2bVyO7834NfCFtbCJbsThAVQl7sULnxpUtiE3I3_Pg&oe=6A2D0271&_nc_sid=10d13b",
              "eligible_for_text_app_activation_badge": false,
              "interop_messaging_user_fbid": "17843386928340094",
              "username": "holstrength",
              "full_name": "HolStrength | Christian Fitness Brand",
              "is_private": false,
              "is_unpublished": false,
              "is_verified": true,
              "show_account_transparency_details": true,
              "transparency_product_enabled": false,
              "third_party_downloads_enabled": 1,
              "feed_post_reshare_disabled": false,
              "account_badges": [],
              "account_type": 3,
              "has_anonymous_profile_picture": false,
              "fan_club_info": {
                "autosave_to_exclusive_highlight": null,
                "connected_member_count": null,
                "fan_club_id": null,
                "fan_club_name": null,
                "fan_consideration_page_revamp_eligiblity": null,
                "has_enough_subscribers_for_ssc": null,
                "is_fan_club_gifting_eligible": null,
                "is_fan_club_referral_eligible": null,
                "subscriber_count": null,
                "has_created_ssc": null,
                "is_free_trial_eligible": null,
                "largest_public_bc_id": null,
                "should_show_playlists_in_profile_tab": null
              }
            },
            "clips_metadata": {
              "achievements_info": {
                "num_earned_achievements": null,
                "show_achievements": false
              },
              "additional_audio_info": {
                "additional_audio_username": null,
                "audio_reattribution_info": {
                  "should_allow_restore": false
                }
              },
              "asset_recommendation_info": null,
              "audio_ranking_info": {
                "best_audio_cluster_id": "1392969992841787"
              },
              "audio_type": "licensed_music",
              "branded_content_tag_info": {
                "can_add_tag": false
              },
              "clips_creation_entry_point": "clips",
              "content_appreciation_info": {
                "enabled": true,
                "entry_point_container": {
                  "comment": {
                    "action_type": "gifting"
                  },
                  "overflow": null,
                  "pill": {
                    "action_type": "gifting",
                    "priority": 1
                  }
                }
              },
              "contextual_highlight_info": null,
              "cutout_sticker_info": [],
              "disable_use_in_clips_client_cache": false,
              "featured_label": null,
              "is_fan_club_promo_video": null,
              "is_public_chat_welcome_video": false,
              "is_shared_to_fb": false,
              "mashup_info": {
                "can_toggle_mashups_allowed": false,
                "formatted_mashups_count": null,
                "has_been_mashed_up": true,
                "has_nonmimicable_additional_audio": false,
                "is_creator_requesting_mashup": false,
                "is_light_weight_check": true,
                "is_pivot_page_available": false,
                "is_light_weight_reuse_allowed_check": false,
                "is_reuse_allowed": false,
                "mashup_type": null,
                "mashups_allowed": false,
                "non_privacy_filtered_mashups_media_count": 1,
                "original_media": null,
                "privacy_filtered_mashups_media_count": null
              },
              "music_canonical_id": "18455463055100927",
              "music_info": {
                "music_asset_info": {
                  "allows_saving": false,
                  "artist_id": "318791467948898",
                  "audio_asset_id": "1655474642367036",
                  "audio_cluster_id": "1392969992841787",
                  "cover_artwork_thumbnail_uri": "https://scontent-bos5-1.xx.fbcdn.net/v/t39.30808-6/650332792_71060841314503_1416809917085791775_n.jpg?stp=dst-jpg_s168x128_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2f2557&_nc_ohc=nPTxUb7rZPUQ7kNvwGEs4zR&_nc_oc=AdrmbkQxsSMO4Rx1aiI5cZYpc6B3nD2bPqqeRveKVB-9NP2astJfuhYkSTdqS-9UqEE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-bos5-1.xx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7a20f&oh=00_Af_VBrgk1I7krwXYJ1QGlcUcctWs9p3-6cPUOmnlXjHhCQ&oe=6A2CF4CE",
                  "cover_artwork_uri": "https://scontent-bos5-1.xx.fbcdn.net/v/t39.30808-6/650332792_71060841314503_1416809917085791775_n.jpg?stp=dst-jpg_s261x260_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2f2557&_nc_ohc=nPTxUb7rZPUQ7kNvwGEs4zR&_nc_oc=AdrmbkQxsSMO4Rx1aiI5cZYpc6B3nD2bPqqeRveKVB-9NP2astJfuhYkSTdqS-9UqEE&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-bos5-1.xx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7a20f&oh=00_Af9u_cA6sILr-aFzE0_Ko4cdGK-WT8leUFtCRDWxDH-8rw&oe=6A2CF4CE",
                  "dark_message": null,
                  "dash_manifest": null,
                  "display_artist": "Dexter and The Moonrocks",
                  "duration_in_ms": 217897,
                  "fast_start_progressive_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNlty8t4cP3Rq5yxfHtP_PoPO2pxMe6gh7PD8ha85O3RN4Nj-nQHLnRyUZmr2Aqi9lazeXNN_jutk3-vbuZPaj5.mp4?strext=1&_nc_cat=105&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=0ZYQDpcAGukQ7kNvwG99Idh&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&_nc_ss=7a20f&oh=00_Af-taeSVWSjiUVS0Yn3LbZMCfyh3gB0SlRx7cXsPKv2U2g&oe=6A2CE3D5",
                  "has_lyrics": false,
                  "highlight_start_times_in_ms": [59000, 109500, 44000],
                  "id": "1655474642367036",
                  "ig_username": "the_moonrocks",
                  "is_eligible_for_audio_effects": true,
                  "is_explicit": false,
                  "progressive_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNlty8t4cP3Rq5yxfHtP_PoPO2pxMe6gh7PD8ha85O3RN4Nj-nQHLnRyUZmr2Aqi9lazeXNN_jutk3-vbuZPaj5.mp4?strext=1&_nc_cat=105&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=0ZYQDpcAGukQ7kNvwG99Idh&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&_nc_ss=7a20f&oh=00_Af-taeSVWSjiUVS0Yn3LbZMCfyh3gB0SlRx7cXsPKv2U2g&oe=6A2CE3D5",
                  "reactive_audio_download_url": null,
                  "sanitized_title": null,
                  "subtitle": "",
                  "title": "Freakin’ Out",
                  "spotify_track_metadata": null,
                  "lyrics": null,
                  "song_monetization_info": null,
                  "licensed_music_subtype": "DEFAULT",
                  "is_eligible_for_vinyl_sticker": false,
                  "web_30s_preview_download_url": "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m69/AQNJXvbeaJen3t4kfNe5DHW1PGPqDEzS7O3GuXnWuuGTDobzQc1cfTLeb8362d2F34mq2GBbvFZHzX6imv-Zxtj8.mp4?strext=1&_nc_cat=111&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=-qwRe0jKEBkQ7kNvwGkqE67&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5WSV9VU0VDQVNFX1BST0RVQ1RfVFlQRS4uQzMuMC5wcm9ncmVzc2l2ZV9hdWRpb19hYWNwXzQ4X2ZyYWdfMl9hdWRpbyIsInhwdl9hc3NldF9pZCI6OTY5NzMzOTU1NDcwOTAzLCJhc3NldF9hZ2VfZGF5cyI6NDcsInZpX3VzZWNhc2VfaWQiOjEwNTY4LCJkdXJhdGlvbl9zIjoyMTcsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_ss=7a20f&_nc_ad=z-m&_nc_cid=0&_nc_zt=28&oh=00_Af8Uh5Atfr_g51m4GsSV7QmVvq0uRP1IQ1OGLfbmdPsUJg&oe=6A2D12DB"
                },
                "music_consumption_info": {
                  "allow_media_creation_with_music": false,
                  "audio_asset_start_time_in_ms": 56000,
                  "derived_content_start_time_in_composition_in_ms": null,
                  "display_labels": null,
                  "audio_filter_infos": [],
                  "audio_muting_info": {
                    "allow_audio_editing": false,
                    "mute_audio": false,
                    "mute_reason_str": "",
                    "show_muted_audio_toast": false
                  },
                  "contains_lyrics": null,
                  "derived_content_id": null,
                  "ig_artist": {
                    "strong_id__": "50380429276",
                    "id": "50380429276",
                    "full_name": "Dexter and The Moonrocks",
                    "is_private": false,
                    "is_verified": true,
                    "pk": 50380429276,
                    "pk_id": "50380429276",
                    "profile_pic_id": "3596544531479280878_50380429276",
                    "profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.2885-19/486451888_876116764599836_2484139502902255595_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDAwLmMyIn0&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=3AKPMsLISg8Q7kNvwEqyLZS&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUBAAAA&ccb=7-5&oh=00_Af9_QPU6gb7UXgbF-8oArHR3Sl88g02CcWe_rjkVHhRegg&oe=6A2D115C&_nc_sid=10d13b",
                    "username": "the_moonrocks"
                  },
                  "is_bookmarked": false,
                  "is_trending_in_clips": true,
                  "overlap_duration_in_ms": 13000,
                  "placeholder_profile_pic_url": "https://scontent-bos5-1.cdninstagram.com/v/t51.12442-15/43985629_311105916145351_58064759811405776_n.jpg?_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2gErZlYFtNgTJHTyDqaQXA7j57JH6I22iRoOkDAGIiYeRo10okFoVMUQF0K8EhLDpz0&_nc_ohc=SlIu03LaJRcQ7kNvwEmBEgx&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&edm=APs17CUAAAAA&ccb=7-5&oh=00_Af-tDtQphNDB6gjPndM-HI6TrVRjd1LZ6mJl1F4ctLr50g&oe=6A2D013D&_nc_sid=10d13b",
                  "should_allow_music_editing": false,
                  "should_mute_audio": false,
                  "should_mute_audio_reason": "",
                  "should_render_soundwave": false,
                  "trend_rank": null,
                  "previous_trend_rank": null
                }
              },
              "nux_info": null,
              "original_sound_info": null,
              "originality_info": null,
              "professional_clips_upsell_type": 0,
              "show_achievements": false,
              "reels_on_the_rise_info": null,
              "reusable_text_attribute_string": null,
              "reusable_text_info": null,
              "shopping_info": null,
              "template_info": null,
              "viewer_interaction_settings": null
            },
            "id": "3902055869500038812_40236340093",
            "strong_id__": "3902055869500038812_40236340093",
            "pk": "3902055869500038812",
            "fbid": "18424852939192586",
            "media_type": 2,
            "like_and_view_counts_disabled": false,
            "code": "DYm4yOrRx6c",
            "taken_at": 1779381522,
            "product_type": "clips",
            "caption_is_edited": true,
            "can_viewer_reshare": true,
            "can_viewer_save": true,
            "comment_count": 56,
            "are_remixes_crosspostable": true,
            "video_versions": [
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQMPbXGzumHfVcyp_JTCkcfSndH52YgwC0rzGAlsc45acYECeJYyyuVD1W9HpbVY25yw5u_VUXht5f18V79z5_kVAVXCzMIvpPUr6Ag.mp4?_nc_cat=100&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=BxnTI0skfVAQ7kNvwH2Ct72&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjgwNTU0MzIyMzExNzYwNywiYXNzZXRfYWdlX2RheXMiOjE4LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6MTMsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=1db3c60384cb48f9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC83NzRCMzgyNzBEQkM4NUE2NEJGQTlBMjkwQjU2RTRBMV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzZDNEQ0MUMyMkVGM0MwRUIzODgyQkJERDU2QkZENUE2X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbOnLrzjej7CRUCKAJDMywXQCpmZmZmZmYYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af-_P8TIEDhh1yRQb_HyVGNVyX-V7OJvpezNygY_6OaiUg&oe=6A290739",
                "height": 1280,
                "width": 720,
                "type": 101,
                "id": "1277460871137981v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 1124458
              },
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQMPbXGzumHfVcyp_JTCkcfSndH52YgwC0rzGAlsc45acYECeJYyyuVD1W9HpbVY25yw5u_VUXht5f18V79z5_kVAVXCzMIvpPUr6Ag.mp4?_nc_cat=100&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=BxnTI0skfVAQ7kNvwH2Ct72&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjgwNTU0MzIyMzExNzYwNywiYXNzZXRfYWdlX2RheXMiOjE4LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6MTMsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=1db3c60384cb48f9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC83NzRCMzgyNzBEQkM4NUE2NEJGQTlBMjkwQjU2RTRBMV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzZDNEQ0MUMyMkVGM0MwRUIzODgyQkJERDU2QkZENUE2X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbOnLrzjej7CRUCKAJDMywXQCpmZmZmZmYYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af-_P8TIEDhh1yRQb_HyVGNVyX-V7OJvpezNygY_6OaiUg&oe=6A290739",
                "height": 1280,
                "width": 720,
                "type": 102,
                "id": "1277460871137981v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 1124458
              },
              {
                "url": "https://scontent-bos5-1.cdninstagram.com/o1/v/t2/f2/m86/AQMPbXGzumHfVcyp_JTCkcfSndH52YgwC0rzGAlsc45acYECeJYyyuVD1W9HpbVY25yw5u_VUXht5f18V79z5_kVAVXCzMIvpPUr6Ag.mp4?_nc_cat=100&_nc_sid=5e9851&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_ohc=BxnTI0skfVAQ7kNvwH2Ct72&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjgwNTU0MzIyMzExNzYwNywiYXNzZXRfYWdlX2RheXMiOjE4LCJ2aV91c2VjYXNlX2lkIjoxMDA5OSwiZHVyYXRpb25fcyI6MTMsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=1db3c60384cb48f9&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC83NzRCMzgyNzBEQkM4NUE2NEJGQTlBMjkwQjU2RTRBMV92aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYUWlnX3hwdl9wbGFjZW1lbnRfcGVybWFuZW50X3YyLzZDNEQ0MUMyMkVGM0MwRUIzODgyQkJERDU2QkZENUE2X2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACbOnLrzjej7CRUCKAJDMywXQCpmZmZmZmYYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HZeadAQA&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&_nc_zt=28&oh=00_Af-_P8TIEDhh1yRQb_HyVGNVyX-V7OJvpezNygY_6OaiUg&oe=6A290739",
                "height": 1280,
                "width": 720,
                "type": 103,
                "id": "1277460871137981v",
                "fallback": null,
                "url_expiration_timestamp_us": null,
                "bandwidth": 1124458
              }
            ],
            "image_versions2": {
              "candidates": [
                {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_Yw8zzcn136UGAjV0COKt43Gb-kHunllj10z5oySFIJA&oe=6A2D120F",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 852,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=dst-jpg_e15_p480x480_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af92YbR8H_K5yhcuYM80auNV_agpY6Ngy3ZbqXkyl6DDgQ&oe=6A2D120F",
                  "width": 480
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 568,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=dst-jpg_e15_p320x320_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af8tNT45WcL2H0YQDX_Y--hPLdyID97g-a1lOxPNp1doAQ&oe=6A2D120F",
                  "width": 320
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 426,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=dst-jpg_e15_p240x240_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af__PQEOVl9HPPYx2-LBjpNrfo2NQljIb4W3nR7gsQHwGA&oe=6A2D120F",
                  "width": 240
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af976yMojrYxgyFRLeLFcsduGj4yXKRmQlQJnjd9k_NmSQ&oe=6A2D120F",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af976yMojrYxgyFRLeLFcsduGj4yXKRmQlQJnjd9k_NmSQ&oe=6A2D120F",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 640,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s640x639_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af976yMojrYxgyFRLeLFcsduGj4yXKRmQlQJnjd9k_NmSQ&oe=6A2D120F",
                  "width": 640
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 480,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s480x480_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af9AypZ03YGe1fjAfRRXJSMSamn7Nfu4Y80ABAa2BHb6TQ&oe=6A2D120F",
                  "width": 480
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 320,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s320x320_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af8kNNOyJXLXzVOL8OJ_HCLHTSIUd0HM0Ofrq2nX77muGg&oe=6A2D120F",
                  "width": 320
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 240,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s240x240_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-OIp2OYs_nhDY26WN7hsATIYtMVfx0kfOo7e37VfhaMA&oe=6A2D120F",
                  "width": 240
                },
                {
                  "estimated_scans_sizes": [],
                  "height": 150,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/703536410_1475580720285941_723786391987114041_n.jpg?stp=c0.248.640.640a_dst-jpg_e15_s150x150_tt6&_nc_cat=110&ig_cache_key=MzkwMjA1NTg2OTUwMDAzODgxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fbmZyYW1lX2NvdmVyX2ZyYW1lLkMzIn0%3D&_nc_ohc=I0WgVl5im6YQ7kNvwEMBNsK&_nc_oc=Adq-wj862g2sSykk9IMjjs3cDepa3fwoEpO7SbcT1pNcqXLvmdBb5HE-NW68UXK9gz0&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af8eLwPoQOGTFjGICUprNZDFV--4u51sfeHDtpOeWO_FSQ&oe=6A2D120F",
                  "width": 150
                }
              ],
              "additional_candidates": {
                "first_frame": {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/705647534_1301661548592012_2042051101779916557_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fYWRkaXRpb25hbF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=KWXLbFmybdsQ7kNvwEOOSWg&_nc_oc=AdqzqGqXxmNCZoloCzsz-ATnYK3Cthjn6ug5zeSKAleQEVMARtc9O6HYP9dohqJd8l4&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-IilK1snlmRiXh_XgekcDZUJ2rp0VS0CjfZBvGIJBkGQ&oe=6A2D10B3",
                  "width": 640
                },
                "igtv_first_frame": {
                  "estimated_scans_sizes": [],
                  "height": 1136,
                  "scans_profile": null,
                  "url": "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/705647534_1301661548592012_2042051101779916557_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRzLjY0MC5zZHIudmlkZW9fYWRkaXRpb25hbF9jb3Zlcl9mcmFtZS5DMyJ9&_nc_ohc=KWXLbFmybdsQ7kNvwEOOSWg&_nc_oc=AdqzqGqXxmNCZoloCzsz-ATnYK3Cthjn6ug5zeSKAleQEVMARtc9O6HYP9dohqJd8l4&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af-IilK1snlmRiXh_XgekcDZUJ2rp0VS0CjfZBvGIJBkGQ&oe=6A2D10B3",
                  "width": 640
                },
                "smart_frame": null
              },
              "scrubber_spritesheet_info_candidates": {
                "default": {
                  "sprite_urls": [
                    "https://scontent-bos5-1.cdninstagram.com/v/t51.71878-15/705374898_1568034685324484_8210481269897468023_n.jpg?_nc_cat=105&ccb=7-5&_nc_sid=efdbef&_nc_ohc=n3GUZ5082hMQ7kNvwFunh49&_nc_oc=AdpJ1q-d-m6VHHKWxKjhHV1SmeGf-eimB-odZMFwliw66vygkgPTzsqWVyDqPeijeXs&_nc_zt=23&_nc_ht=scontent-bos5-1.cdninstagram.com&_nc_gid=Cb947IFjRDhbeOoUvuQPcg&_nc_ss=7e289&oh=00_Af_tqcHe_tkAXqY5UdXIXzjHTjHdiNL9k79hfmkPe1V1xQ&oe=6A2D077C"
                  ],
                  "file_size_kb": 455,
                  "max_thumbnails_per_sprite": 105,
                  "rendered_width": 96,
                  "sprite_height": 1232,
                  "sprite_width": 1500,
                  "thumbnail_duration": 0.12571428571429,
                  "thumbnail_height": 176,
                  "thumbnail_width": 100,
                  "thumbnails_per_row": 15,
                  "total_thumbnail_num_per_sprite": 105,
                  "video_length": 13.2
                }
              },
              "smart_thumbnail_enabled": null
            },
            "has_audio": true,
            "like_count": 5716,
            "locations": [],
            "is_dash_eligible": 1,
            "is_unified_video": false,
            "enable_media_notes_production": false,
            "play_count": 102388,
            "fb_play_count": 17355,
            "ig_play_count": 85033,
            "is_third_party_downloads_eligible": true,
            "original_width": 1080,
            "original_height": 1920,
            "is_reuse_allowed": false,
            "has_shared_to_fb": 0,
            "has_privately_liked": false,
            "ig_media_sharing_disabled": false,
            "organic_tracking_token": "eyJ2ZXJzaW9uIjo2LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiQXc4U3NPanhycVJzc2ZzQkxXVTh1SkQzOTAyMDU1ODY5NTAwMDM4ODEyIiwic2VydmVyX3Rva2VuIjoiMTc4MDk1MTYwMjQ4M3wzOTAyMDU1ODY5NTAwMDM4ODEyfDQwMjM2MzQwMDkzfGExMjViOWYzZGY1ZDY3ZjA0ODgwZGVlMTc4MjI1NDM2ZmEwMDAxOTBkNjg3MTVjYjliNGM0YjkxZWY4Nzk3YzcifSwic2lnbmF0dXJlIjoiIn0=",
            "has_views_fetching": true,
            "video_duration": 13.2,
            "is_post_live_clips_media": false,
            "is_quiet_post": false,
            "is_comments_gif_composer_enabled": false,
            "media_cropping_info": {
              "four_by_three_crop": {
                "crop_left": 0,
                "crop_right": 1,
                "crop_top": 0.21813403416557,
                "crop_bottom": 0.96714848883049
              }
            },
            "clips_tab_pinned_user_ids": []
          }
        ],
        "cursor": "Gsbyq....",
        "has_more": true
      },
    },
    {
      name: "Trending Reels",
      method: "GET",
      description:
        "Get popular reels from the last seven days, not an official global ranking. Results can repeat across calls; too few verified recent reels cause an uncharged 503.",
      fullDescription:
        "Discovers reels through Instagram's public Popular pages and current featured topics, with pagination handled internally. Each reel's actual publication timestamp is checked: posts older than seven days, posts with unavailable dates, and unavailable posts are excluded. Results are deduplicated within each response and ordered by available play counts. This is recent popular-Reels discovery, not Instagram's official global trending ranking or a measure of view growth. Returns up to 12 reels, and repeated calls can overlap. Returns `reels` with shortcode, URL, caption, publication date, media URLs, available engagement counts, and user info. Missing engagement counts may be null. Successful requests cost one credit; if Instagram supplies too few verified recent reels, the endpoint returns an uncharged 503 rather than including older posts.",
      path: "/v1/instagram/reels/trending",
      params: [],
      sampleResponse: {
        "success": true,
        "credits_remaining": 99,
        "credits_charged": 1,
        "reels": [
          {
            "id": "4000819054877393649",
            "pk": "4000819054877393649",
            "shortcode": "DeFw7uwlMLx",
            "url": "https://www.instagram.com/reel/DeFw7uwlMLx/",
            "caption": "Impatiently waiting for #UFC335...\n\nThe countdown is on to @CharlesDoBronxs vs @DiegoLopesMMA\n\n[ LIVE DEC 12 on @ParamountPlus ]",
            "taken_at": "2026-10-04T23:00:03.000Z",
            "media_type": 2,
            "product_type": "clips",
            "video_url": "https://scontent.cdninstagram.com/example.mp4",
            "video_versions": [
              {
                "type": 101,
                "url": "https://scontent.cdninstagram.com/example.mp4"
              }
            ],
            "image_url": "https://scontent.cdninstagram.com/example.jpg",
            "image_versions2": {
              "additional_candidates": {
                "first_frame": {
                  "url": "https://scontent.cdninstagram.com/example.jpg"
                }
              },
              "candidates": [
                {
                  "url": "https://scontent.cdninstagram.com/example.jpg",
                  "height": 1920,
                  "width": 1080
                }
              ]
            },
            "original_width": 1080,
            "original_height": 1920,
            "has_audio": true,
            "like_count": 423127,
            "comment_count": 1623,
            "play_count": 5112349,
            "ig_play_count": null,
            "clips_metadata": {
              "music_info": null,
              "original_sound_info": {
                "audio_asset_id": "28770083305965221",
                "original_audio_title": "Original audio",
                "ig_artist": {
                  "username": "ufc",
                  "id": "22832340"
                },
                "is_explicit": false,
                "should_mute_audio": false,
                "consumption_info": {
                  "should_mute_audio_reason": "",
                  "is_trending_in_clips": false
                },
                "audio_filter_infos": null
              }
            },
            "user": {
              "id": "17841401450200356",
              "pk": "22832340",
              "username": "ufc",
              "full_name": "UFC",
              "profile_pic_url": "https://scontent.cdninstagram.com/example.jpg",
              "is_verified": true,
              "is_private": false
            }
          }
        ]
      },
    },
    // {
    //   name: "Comments (We handle pagination)",
    //   method: "GET",
    //   description:
    //     "Get comments from an Instagram post or reel. Note! that this costs more than 1 credit! This costs 1 credit per 15 comments. This won't return *all* the comments, but a good number of them.",
    //   path: "/v1/instagram/post/comments",
    //   credits: {
    //     type: "per_item",
    //     cost: 1,
    //     per: 15,
    //   },
    //   params: [
    //     {
    //       name: "url",
    //       type: "string",
    //       required: true,
    //       placeholder: "https://www.instagram.com/p/CgHwuFKF-Kg",
    //       description: "Instagram post or reel URL",
    //     },
    //     {
    //       name: "amount",
    //       type: "number",
    //       required: false,
    //       description:
    //         "The number of comments to return. Default is 15. Max is probably around 300, but its all up to IG and how much they will return publicly.",
    //       placeholder: 15,
    //     },
    //   ],
    //   sampleResponse: {
    //     success: true,
    //     num_comments_grabbed: 343,
    //     credit_cost: 24,
    //     comments: [
    //       {
    //         id: "17916526530048829",
    //         text: "😂😂😂😂😂😂😂",
    //         created_at: "2025-01-17T14:07:40.000Z",
    //         user: {
    //           is_verified: false,
    //           id: "64101106104",
    //           pk: "64101106104",
    //           is_unpublished: null,
    //           profile_pic_url:
    //             "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/515857435_17913060081138105_4433643099177509543_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=109&_nc_oc=Q6cZ2QF0RUclxaxRVDdjSMaair3xlIKXj6qV8ecAwZMvDqy1ACajqWexeI0G2B8VAxnW8eM&_nc_ohc=K0_G5Fx9CXEQ7kNvwE0Vfo4&_nc_gid=NBHJ0qb2fvHOgXrdfoebLw&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AfR73RRM2S6GVMq3yEEDZx1sKlx2HQBEu_332NHLm_ld7w&oe=687F1930&_nc_sid=d62176",
    //           username: "hearts4_therealest",
    //           fbid_v2: "17841464143122638",
    //         },
    //       },
    //       {
    //         id: "17931241376801152",
    //         text: "😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂",
    //         created_at: "2024-08-30T17:24:32.000Z",
    //         user: {
    //           is_verified: false,
    //           id: "33778481496",
    //           pk: "33778481496",
    //           is_unpublished: null,
    //           profile_pic_url:
    //             "https://scontent-scl2-1.cdninstagram.com/v/t51.2885-19/464760996_1254146839119862_3605321457742435801_n.png?stp=dst-jpg_e0_s150x150_tt6&cb=8577c754-c2464923&_nc_ht=scontent-scl2-1.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QF1ncIXv-_c-Lhp0II64rOAdUJzBcaRSK2kukM4lb0Mmud0_K8Lch0QRLtEn1mKHo1O-db9dRnPxgzPjxLxLeyU&_nc_ohc=DaCttfv6CKgQ7kNvwGeynrm&_nc_gid=9Iv9lw1l_pjnbGj7YcuO7A&edm=AEsR1pMBAAAA&ccb=7-5&ig_cache_key=YW5vbnltb3VzX3Byb2ZpbGVfcGlj.3-ccb7-5-cb8577c754-c2464923&oh=00_AfSc4Bm7f6Jsv9qPJeZjsCXtZXISQMBKxLNBdEvFYlt3Ug&oe=687F3828&_nc_sid=e2f88a",
    //           username: "fuckmswerv",
    //           fbid_v2: "17841433644902310",
    //         },
    //       },
    //       {
    //         id: "18037210901506897",
    //         text: "😂😂😂😂😂",
    //         created_at: "2024-08-28T02:30:25.000Z",
    //         user: {
    //           is_verified: false,
    //           id: "1959716030",
    //           pk: "1959716030",
    //           is_unpublished: null,
    //           profile_pic_url:
    //             "https://scontent-lga3-3.cdninstagram.com/v/t51.2885-19/472195737_2670408769835552_6982359231760651705_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=108&_nc_oc=Q6cZ2QF0RUclxaxRVDdjSMaair3xlIKXj6qV8ecAwZMvDqy1ACajqWexeI0G2B8VAxnW8eM&_nc_ohc=Vj5Md0OGYSEQ7kNvwHaT6iW&_nc_gid=NBHJ0qb2fvHOgXrdfoebLw&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AfSPkbhYnecidyP28MQCwAa_5NT8aYVN7qBUKPHoK2OikA&oe=687F2F89&_nc_sid=d62176",
    //           username: "v.ibeswithmo",
    //           fbid_v2: "17841402040904964",
    //         },
    //       },
    //       {
    //         id: "18356511118113286",
    //         text: "@xxanaxdamage",
    //         created_at: "2024-07-28T06:34:24.000Z",
    //         user: {
    //           is_verified: false,
    //           id: "12556711876",
    //           pk: "12556711876",
    //           is_unpublished: null,
    //           profile_pic_url:
    //             "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/521407303_18135459274423877_1928332390050004414_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=105&_nc_oc=Q6cZ2QF0RUclxaxRVDdjSMaair3xlIKXj6qV8ecAwZMvDqy1ACajqWexeI0G2B8VAxnW8eM&_nc_ohc=PLj9PoDtTWEQ7kNvwHST_aq&_nc_gid=NBHJ0qb2fvHOgXrdfoebLw&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AfS2paK8NfIvsofgOVWmFlJd8rlY7hfj09TlNujSr5jNrw&oe=687F3D7F&_nc_sid=d62176",
    //           username: "dirtydreadslol",
    //           fbid_v2: "17841412716289588",
    //         },
    //       },
    //       {
    //         id: "18094964092430915",
    //         text: "lol 😂",
    //         created_at: "2024-07-01T08:07:04.000Z",
    //         user: {
    //           is_verified: false,
    //           id: "5733134375",
    //           pk: "5733134375",
    //           is_unpublished: null,
    //           profile_pic_url:
    //             "https://scontent-lga3-2.cdninstagram.com/v/t51.2885-19/474108436_484529044349887_1991397815099366609_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-lga3-2.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QF0RUclxaxRVDdjSMaair3xlIKXj6qV8ecAwZMvDqy1ACajqWexeI0G2B8VAxnW8eM&_nc_ohc=oRzXdFjS4OMQ7kNvwHAoDvx&_nc_gid=NBHJ0qb2fvHOgXrdfoebLw&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AfT0NUFRgX8gTTZQYePw89vAXO1PF3Mch508gaJbH6WuTA&oe=687F45C5&_nc_sid=d62176",
    //           username: "officialrickrosa",
    //           fbid_v2: "17841405711276641",
    //         },
    //       },
    //     ],
    //   },
    // },
    {
      name: "Comments",
      method: "GET",
      description: "Get post or reel comments; expect about 90% success. Pages with comments cost 1 credit, or 15 with include_replies=true. Empty pages and errors cost 0 credits.",
      fullDescription:
        "Retrieves comments on a public Instagram post or reel. Each comment includes the comment text, creation timestamp, reply count when Instagram provides it, and commenter details such as username, user ID, verification status, and profile picture URL. `child_comment_count` can be null when Instagram does not expose the count publicly. Set `include_replies=true` to fetch the first page of replies for every returned comment. This adds `replies`, `replies_cursor`, and `has_more_replies` to each comment. Successful pages with `comments: []` cost 0 credits, even with `include_replies=true`. Pages with comments cost 1 credit, or 15 credits with `include_replies=true`, even if no replies are returned. Errors are not charged. This option is much slower than a normal comments request and may time out at 29 seconds. Supports cursor-based pagination to load additional comment pages. The first page includes `comment_count`: the total including replies, or null if unavailable." + "\n\n" + "You should expect ~90% success rate.",
      path: "/v2/instagram/post/comments",
      params: [
        {
          name: "url",
          type: "string",
          required: true,
          description: "Instagram post or reel URL.",
          fullDescription: "The URL of the post or reel to get comments from",
          placeholder: "https://www.instagram.com/reel/DOq6eV6iIgD",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description:
            "Pass the previous response's cursor for more comments.",
          fullDescription: "The cursor to get more comments. Get 'cursor' from previous response.",
          placeholder: "eyJjYWNoZWRfY29tbWVud...",
        },
        {
          name: "include_replies",
          type: "boolean",
          required: false,
          description:
            "Include replies for each comment. Costs 15 credits if comments are returned, even without replies; empty pages cost 0. Slower and may time out at 29 seconds.",
          fullDescription: "Set to true to include replies for every returned comment. Costs 15 credits when comments are returned, even if no replies are found; successful pages with no comments cost 0 credits. This is much slower and may time out at 29 seconds.",
          placeholder: "true",
          credits: 15,
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 33929114,
        credits_charged: 15,
        comment_count: null,
        comments: [
          {
            id: "18051843701642870",
            text: '"...but who wants to know people who don\'t love animals anyway?". ❤️',
            created_at: "2025-09-16T17:03:04.000Z",
            "comment_like_count": 0,
            "child_comment_count": 0,
            replies: [],
            replies_cursor: null,
            has_more_replies: false,
            user: {
              is_verified: false,
              id: "46773599357",
              pk: "46773599357",
              is_unpublished: null,
              profile_pic_url:
                "https://scontent-dfw5-1.cdninstagram.com/v/t51.2885-19/542013919_18051324464559358_4060586438619554592_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-dfw5-1.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QEVOAPWq7DXE6cVfhoMQb0GTMvPo_vizELP9TUgQylvA5jBW1WSonDzvjeTQpAGJ3w&_nc_ohc=b__bzrMG6kYQ7kNvwGXM67R&_nc_gid=oDBffhoPbGLAq2tbCGpGKg&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AflThVwZ86n6DiACA5-zJCNFQZWBwHfaG6AXZclgea57BA&oe=695A3139&_nc_sid=d62176",
              username: "catherina_thijs",
              fbid_v2: "17841446780736699",
            },
          },
          {
            id: "18111838858552963",
            text: "What a lovely lady, I'm with her who wants to know anyone who doesn't love animals ❤️👏",
            created_at: "2025-09-16T19:53:21.000Z",
            "comment_like_count": 0,
            "child_comment_count": 0,
            replies: [],
            replies_cursor: null,
            has_more_replies: false,
            user: {
              is_verified: false,
              id: "45139684051",
              pk: "45139684051",
              is_unpublished: null,
              profile_pic_url:
                "https://scontent-dfw5-2.cdninstagram.com/v/t51.2885-19/131041534_206071521057900_4698154526741005751_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40NTMuYzIifQ&_nc_ht=scontent-dfw5-2.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QEVOAPWq7DXE6cVfhoMQb0GTMvPo_vizELP9TUgQylvA5jBW1WSonDzvjeTQpAGJ3w&_nc_ohc=235kWnXbjA4Q7kNvwGllJXn&_nc_gid=oDBffhoPbGLAq2tbCGpGKg&edm=AKp6CbIBAAAA&ccb=7-5&oh=00_AfnV5mP6h6-wQ_Jy4mM5vjCuZ-5vbGiAUEw-dtjcjpiWAA&oe=695A1D02&_nc_sid=d62176",
              username: "yvonne.tate.3",
              fbid_v2: "17841445241532460",
            },
          },
        ],
        cursor: "AQHSpoi6HyDbzYRMzrD.........",
      },
    },
    {
      name: "Comment Replies",
      method: "GET",
      description: "Get replies to an Instagram comment.",
      fullDescription:
        "Retrieves the public replies to a specific Instagram comment. Pass the post or reel URL and the parent comment's `id` from the Comments endpoint. Returns reply text, timestamps, engagement counts, parent comment ID, and user details. Paginate with `cursor` when `has_more` is true.",
      path: "/v1/instagram/post/comment/replies",
      paginationField: "cursor",
      params: [
        {
          name: "url",
          type: "string",
          required: true,
          description: "Instagram post or reel URL.",
          fullDescription: "The Instagram post or reel URL",
          placeholder: "https://www.instagram.com/reel/C8rKmYvsrck",
        },
        {
          name: "comment_id",
          type: "string",
          required: true,
          description: "Parent comment ID from the Comments endpoint.",
          fullDescription: "The parent comment ID from the Comments endpoint",
          placeholder: "18038110327814211",
        },
        {
          name: "cursor",
          type: "string",
          required: false,
          description: "Pass the previous response's cursor for more replies.",
          fullDescription: "The cursor to get more replies. Get `cursor` from the previous response.",
          placeholder: "QVFDc29...",
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 100,
        comments: [
          {
            id: "18277034998224667",
            text: "@username Thanks for the reply!",
            comment_like_count: null,
            child_comment_count: 0,
            created_at: "2024-06-28T06:20:32.000Z",
            parent_comment_id: "18038110327814211",
            user: {
              id: "25621023419",
              pk: "25621023419",
              username: "username",
              is_verified: false,
              profile_pic_url: "https://instagram.fosu2-2.fna.fbcdn.net/....jpg",
            },
          },
        ],
        cursor: null,
        has_more: false,
      },
    },
    // {
    //   name: "Reels (We handle pagination)",
    //   method: "GET",
    //   description:
    //     "Get the public reels from a user's profile. Can provide a user_id or handle, but for faster response times, use user_id. This won't include pinned reels right now. And I'm not sure why, but it looks like IG doesn't return the description of the reel on this endpoint :( You'll have to use the post detail endpoint to get that.",
    //   path: "/v1/instagram/user/reels/simple",
    //   paginationField: "max_id",
    //   responseFields: [
    //     {
    //       path: "[0].media.video_versions[0].url",
    //       description: "The URL of the video",
    //     },
    //   ],
    //   credits: {
    //     type: "per_item",
    //     cost: 1,
    //     per: 12,
    //   },
    //   sampleResponse: [
    //     {
    //       media: {
    //         taken_at: 1736294201,
    //         pk: "3540614075954356349",
    //         id: "3540614075954356349_2700692569",
    //         fbid: "17882057793200056",
    //         device_timestamp: 1736293997172889,
    //         caption_is_edited: false,
    //         strong_id__: "3540614075954356349_2700692569",
    //         deleted_reason: 0,
    //         has_shared_to_fb: 0,
    //         has_delayed_metadata: false,
    //         mezql_token: "",
    //         share_count_disabled: false,
    //         is_visual_reply_commenter_notice_enabled: true,
    //         like_and_view_counts_disabled: false,
    //         is_post_live_clips_media: false,
    //         logging_info_token:
    //           "GCAyOWRmOTRjMTNmOGU0ZWRkYTBmMmMyNDRmYmI2MDkzOQA=",
    //         comment_threading_enabled: true,
    //         is_unified_video: false,
    //         commerciality_status: "not_commercial",
    //         client_cache_key: "MzU0MDYxNDA3NTk1NDM1NjM0OQ==.3",
    //         integrity_review_decision: "pending",
    //         should_request_ads: false,
    //         is_reshare_of_text_post_app_media_in_ig: false,
    //         has_privately_liked: false,
    //         filter_type: 0,
    //         photo_of_you: false,
    //         can_see_insights_as_brand: false,
    //         media_type: 2,
    //         code: "DEiyb48AeB9",
    //         caption: null,
    //         sharing_friction_info: {
    //           bloks_app_url: null,
    //           should_have_sharing_friction: false,
    //           sharing_friction_payload: null,
    //         },
    //         timeline_pinned_user_ids: [],
    //         play_count: 3865,
    //         has_views_fetching: true,
    //         ig_play_count: 3865,
    //         creator_viewer_insights: [],
    //         display_uri:
    //           "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=c0.437.1125.1125a_dst-jpg_e35_s1080x1080_sh0.08_tt6&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYBMUqMGF854Dkvrdy0fcq5_XE1mP3WCnie-qJbKLn1J6g&oe=6799BC5B&_nc_sid=c024bc",
    //         fb_user_tags: {
    //           in: [],
    //         },
    //         coauthor_producers: [],
    //         coauthor_producer_can_see_organic_insights: false,
    //         invited_coauthor_producers: [],
    //         is_in_profile_grid: false,
    //         profile_grid_control_enabled: false,
    //         media_cropping_info: {
    //           square_crop: {
    //             crop_left: 0,
    //             crop_right: 0,
    //             crop_top: 0,
    //             crop_bottom: 0,
    //           },
    //         },
    //         user: {
    //           fbid_v2: "17841402777077586",
    //           feed_post_reshare_disabled: false,
    //           full_name: "Adrian Horning",
    //           id: "2700692569",
    //           is_private: false,
    //           is_unpublished: false,
    //           pk: "2700692569",
    //           pk_id: "2700692569",
    //           show_account_transparency_details: true,
    //           strong_id__: "2700692569",
    //           third_party_downloads_enabled: 1,
    //           username: "adrianhorning",
    //           account_type: 2,
    //           account_badges: [],
    //           fan_club_info: {
    //             autosave_to_exclusive_highlight: null,
    //             connected_member_count: null,
    //             fan_club_id: null,
    //             fan_club_name: null,
    //             has_created_ssc: null,
    //             has_enough_subscribers_for_ssc: null,
    //             is_fan_club_gifting_eligible: null,
    //             is_fan_club_referral_eligible: null,
    //             is_free_trial_eligible: null,
    //             largest_public_bc_id: null,
    //             subscriber_count: null,
    //             fan_consideration_page_revamp_eligiblity: null,
    //           },
    //           has_anonymous_profile_picture: false,
    //           hd_profile_pic_url_info: {
    //             height: 489,
    //             url: "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYCULbiJvkLVOId6oh0dRDWxdY0HbT4Jqieilt1Q6lKI-Q&oe=6799C629&_nc_sid=c024bc",
    //             width: 489,
    //           },
    //           hd_profile_pic_versions: [
    //             {
    //               height: 320,
    //               url: "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAoEHwnmpFiIfU_OC2yqe680pEPlFJ48YSiA1SbWXt5mA&oe=6799C629&_nc_sid=c024bc",
    //               width: 320,
    //             },
    //           ],
    //           is_verified: true,
    //           profile_pic_id: "3311464805325669781_2700692569",
    //           profile_pic_url:
    //             "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAHLjvYkI0DRhvpmHLOwamApWue1oEEYS0yACVYqY6kIg&oe=6799C629&_nc_sid=c024bc",
    //           transparency_product_enabled: false,
    //           is_embeds_disabled: false,
    //         },
    //         owner: {
    //           fbid_v2: "17841402777077586",
    //           feed_post_reshare_disabled: false,
    //           full_name: "Adrian Horning",
    //           id: "2700692569",
    //           is_private: false,
    //           is_unpublished: false,
    //           pk: "2700692569",
    //           pk_id: "2700692569",
    //           show_account_transparency_details: true,
    //           strong_id__: "2700692569",
    //           third_party_downloads_enabled: 1,
    //           username: "adrianhorning",
    //           account_type: 2,
    //           account_badges: [],
    //           fan_club_info: {
    //             autosave_to_exclusive_highlight: null,
    //             connected_member_count: null,
    //             fan_club_id: null,
    //             fan_club_name: null,
    //             has_created_ssc: null,
    //             has_enough_subscribers_for_ssc: null,
    //             is_fan_club_gifting_eligible: null,
    //             is_fan_club_referral_eligible: null,
    //             is_free_trial_eligible: null,
    //             largest_public_bc_id: null,
    //             subscriber_count: null,
    //             fan_consideration_page_revamp_eligiblity: null,
    //           },
    //           has_anonymous_profile_picture: false,
    //           hd_profile_pic_url_info: {
    //             height: 489,
    //             url: "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYCULbiJvkLVOId6oh0dRDWxdY0HbT4Jqieilt1Q6lKI-Q&oe=6799C629&_nc_sid=c024bc",
    //             width: 489,
    //           },
    //           hd_profile_pic_versions: [
    //             {
    //               height: 320,
    //               url: "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAoEHwnmpFiIfU_OC2yqe680pEPlFJ48YSiA1SbWXt5mA&oe=6799C629&_nc_sid=c024bc",
    //               width: 320,
    //             },
    //           ],
    //           is_verified: true,
    //           profile_pic_id: "3311464805325669781_2700692569",
    //           profile_pic_url:
    //             "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAHLjvYkI0DRhvpmHLOwamApWue1oEEYS0yACVYqY6kIg&oe=6799C629&_nc_sid=c024bc",
    //           transparency_product_enabled: false,
    //           is_embeds_disabled: false,
    //         },
    //         image_versions2: {
    //           candidates: [
    //             {
    //               width: 1125,
    //               height: 2000,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYAiYmvb1JhY3MKxo5WPa11MfTK03LxG47fu6_Jz0R8R3g&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 720,
    //               height: 1280,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e35_p720x720_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYAGxJDmdsuK-xlgtmlBwKJ-tKqQVMuHOmDxum-dgIrZkw&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 640,
    //               height: 1138,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYC9k5PY5bwQsDkdpGUkaDHqPwS_in7YqWxORVB-3dwQZQ&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 480,
    //               height: 853,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_p480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYCUvGdd1baCYkxUGUSaOh4RFeJRdi8Y812OWjORQ-jAdA&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 320,
    //               height: 569,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_p320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYCiEoIxvxx55sNvb1JdptyupRHrHP6FdcWOtr32_fS2HA&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 240,
    //               height: 427,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_p240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYBxqXGx3qAQf0eKf46E5DaraFbsQ0b3zsd2UBDdygfe0Q&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //             {
    //               width: 150,
    //               height: 267,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472965900_18326364268092570_5931185706033057724_n.jpg?stp=dst-jpg_e15_p150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xMTI1eDIwMDAuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=106&_nc_ohc=xKs91h4eoI0Q7kNvgHx4SqG&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzU0MDYxNDA3NTk1NDM1NjM0OQ%3D%3D.3-ccb7-5&oh=00_AYAlMb7gEKBjtnl1_ShVsinPiF5Qr2HbD5jQsv5mwSWaUA&oe=6799BC5B&_nc_sid=c024bc",
    //             },
    //           ],
    //           additional_candidates: {
    //             igtv_first_frame: {
    //               width: 640,
    //               height: 1136,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472156041_1981499425697076_8811503594595218675_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=100&_nc_ohc=87-uLKHZ5j8Q7kNvgFrg5Zi&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAzmxkIWuVHsLi6xgKu2LQN-NaIw9zwjUd3ZB84JHBXsA&oe=6799D877&_nc_sid=c024bc",
    //             },
    //             first_frame: {
    //               width: 640,
    //               height: 1136,
    //               url: "https://scontent-ord5-3.cdninstagram.com/v/t51.2885-15/472156041_1981499425697076_8811503594595218675_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-ord5-3.cdninstagram.com&_nc_cat=100&_nc_ohc=87-uLKHZ5j8Q7kNvgFrg5Zi&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAzmxkIWuVHsLi6xgKu2LQN-NaIw9zwjUd3ZB84JHBXsA&oe=6799D877&_nc_sid=c024bc",
    //             },
    //             smart_frame: null,
    //           },
    //           scrubber_spritesheet_info_candidates: {
    //             default: {
    //               video_length: 76.783,
    //               thumbnail_width: 100,
    //               thumbnail_height: 178,
    //               thumbnail_duration: 0.7312666666666667,
    //               sprite_urls: [
    //                 "https://scontent-ord5-1.cdninstagram.com/v/t51.2885-15/472833100_1601154683903881_7949634073549937550_n.jpg?_nc_ht=scontent-ord5-1.cdninstagram.com&_nc_cat=101&_nc_ohc=kyxo3RURpZIQ7kNvgE3eGIF&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYDienfXlM4Iah8f_dW76ygZkGrdWxOd3KZ6cGStdWk1eg&oe=6799EE78&_nc_sid=c024bc",
    //               ],
    //               thumbnails_per_row: 15,
    //               total_thumbnail_num_per_sprite: 105,
    //               max_thumbnails_per_sprite: 105,
    //               sprite_width: 1500,
    //               sprite_height: 1246,
    //               rendered_width: 96,
    //               file_size_kb: 299,
    //             },
    //           },
    //         },
    //         original_width: 720,
    //         original_height: 1280,
    //         is_artist_pick: false,
    //         enable_media_notes_production: false,
    //         product_type: "clips",
    //         is_paid_partnership: false,
    //         music_metadata: null,
    //         organic_tracking_token:
    //           "eyJ2ZXJzaW9uIjo1LCJwYXlsb2FkIjp7ImlzX2FuYWx5dGljc190cmFja2VkIjp0cnVlLCJ1dWlkIjoiMWRhYzJlOWQxNWFmNDU3NGJkYmYzZmMxODIyODFmMzMzNTQwNjE0MDc1OTU0MzU2MzQ5In0sInNpZ25hdHVyZSI6IiJ9",
    //         is_third_party_downloads_eligible: true,
    //         ig_media_sharing_disabled: false,
    //         are_remixes_crosspostable: true,
    //         boost_unavailable_identifier: null,
    //         boost_unavailable_reason: null,
    //         boost_unavailable_reason_v2: [],
    //         subscribe_cta_visible: false,
    //         is_cutout_sticker_allowed: false,
    //         gen_ai_detection_method: {
    //           detection_method: "NONE",
    //         },
    //         fb_aggregated_like_count: 0,
    //         fb_aggregated_comment_count: 0,
    //         has_high_risk_gen_ai_inform_treatment: false,
    //         open_carousel_show_follow_button: false,
    //         is_tagged_media_shared_to_viewer_profile_grid: false,
    //         should_show_author_pog_for_tagged_media_shared_to_profile_grid: false,
    //         is_eligible_for_media_note_recs_nux: false,
    //         is_social_ufi_disabled: false,
    //         is_eligible_for_meta_ai_share: true,
    //         meta_ai_suggested_prompts: [],
    //         can_reply: false,
    //         is_eligible_content_for_post_roll_ad: false,
    //         can_view_more_preview_comments: false,
    //         preview_comments: [],
    //         comment_count: 12,
    //         hide_view_all_comment_entrypoint: false,
    //         is_comments_gif_composer_enabled: true,
    //         comment_inform_treatment: {
    //           action_type: null,
    //           should_have_inform_treatment: false,
    //           text: "",
    //           url: null,
    //         },
    //         has_liked: false,
    //         like_count: 126,
    //         video_sticker_locales: [],
    //         is_dash_eligible: 1,
    //         number_of_qualities: 3,
    //         video_versions: [
    //           {
    //             height: 853,
    //             type: 101,
    //             url: "https://scontent-ord5-2.cdninstagram.com/o1/v/t16/f2/m86/AQNnK3RhLzpoAq5frHQ4tr0ukvsmz9S1vMh3hrsKqknkqn_5rSMJJ-G4d3m5qQeXaiijzhoXcTJOsWeicR9U11hqAe2aiGLrVgnsq7w.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=1270788217346509_2913271887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNTQzRTMyRUZFQTAwNDU0NUNFNTkwNThEQzJDM0U4NF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dGWTFCaHowdGl1RTIyd0ZBQWVEemNJUFpBQlVicV9FQUFBRhUCAsgBACgAGAAbABUAACaagsiP%2BMePQBUCKAJDMywXQFMt41P3ztkYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYB4gZagLKrlCAo6WLS3oiRVr_p1fsq008W2I7GZ80uL-g&oe=6795C6C3&_nc_sid=c024bc",
    //             width: 480,
    //           },
    //           {
    //             height: 853,
    //             type: 103,
    //             url: "https://scontent-ord5-2.cdninstagram.com/o1/v/t16/f2/m86/AQNnK3RhLzpoAq5frHQ4tr0ukvsmz9S1vMh3hrsKqknkqn_5rSMJJ-G4d3m5qQeXaiijzhoXcTJOsWeicR9U11hqAe2aiGLrVgnsq7w.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=1270788217346509_2913271887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNTQzRTMyRUZFQTAwNDU0NUNFNTkwNThEQzJDM0U4NF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dGWTFCaHowdGl1RTIyd0ZBQWVEemNJUFpBQlVicV9FQUFBRhUCAsgBACgAGAAbABUAACaagsiP%2BMePQBUCKAJDMywXQFMt41P3ztkYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYB4gZagLKrlCAo6WLS3oiRVr_p1fsq008W2I7GZ80uL-g&oe=6795C6C3&_nc_sid=c024bc",
    //             width: 480,
    //           },
    //           {
    //             height: 853,
    //             type: 102,
    //             url: "https://scontent-ord5-2.cdninstagram.com/o1/v/t16/f2/m86/AQNnK3RhLzpoAq5frHQ4tr0ukvsmz9S1vMh3hrsKqknkqn_5rSMJJ-G4d3m5qQeXaiijzhoXcTJOsWeicR9U11hqAe2aiGLrVgnsq7w.mp4?stp=dst-mp4&efg=eyJxZV9ncm91cHMiOiJbXCJpZ193ZWJfZGVsaXZlcnlfdnRzX290ZlwiXSIsInZlbmNvZGVfdGFnIjoidnRzX3ZvZF91cmxnZW4uY2xpcHMuYzIuNzIwLmJhc2VsaW5lIn0&_nc_cat=104&vs=1270788217346509_2913271887&_nc_vs=HBksFQIYUmlnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xNTQzRTMyRUZFQTAwNDU0NUNFNTkwNThEQzJDM0U4NF92aWRlb19kYXNoaW5pdC5tcDQVAALIAQAVAhg6cGFzc3Rocm91Z2hfZXZlcnN0b3JlL0dGWTFCaHowdGl1RTIyd0ZBQWVEemNJUFpBQlVicV9FQUFBRhUCAsgBACgAGAAbABUAACaagsiP%2BMePQBUCKAJDMywXQFMt41P3ztkYEmRhc2hfYmFzZWxpbmVfMV92MREAdf4HAA%3D%3D&ccb=9-4&oh=00_AYB4gZagLKrlCAo6WLS3oiRVr_p1fsq008W2I7GZ80uL-g&oe=6795C6C3&_nc_sid=c024bc",
    //             width: 480,
    //           },
    //         ],
    //         video_duration: 76.783,
    //         has_audio: true,
    //         clips_tab_pinned_user_ids: [],
    //         clips_metadata: {
    //           breaking_content_info: null,
    //           breaking_creator_info: null,
    //           clips_creation_entry_point: "clips",
    //           featured_label: null,
    //           is_public_chat_welcome_video: false,
    //           is_shared_to_fb: false,
    //           professional_clips_upsell_type: 0,
    //           reels_on_the_rise_info: null,
    //           show_tips: null,
    //           achievements_info: {
    //             num_earned_achievements: null,
    //             show_achievements: false,
    //           },
    //           additional_audio_info: {
    //             additional_audio_username: null,
    //             audio_reattribution_info: {
    //               should_allow_restore: false,
    //             },
    //           },
    //           asset_recommendation_info: null,
    //           audio_ranking_info: {
    //             best_audio_cluster_id: "625582050157081",
    //           },
    //           audio_type: "original_sounds",
    //           branded_content_tag_info: {
    //             can_add_tag: false,
    //           },
    //           challenge_info: null,
    //           content_appreciation_info: {
    //             enabled: false,
    //             entry_point_container: null,
    //           },
    //           contextual_highlight_info: null,
    //           cutout_sticker_info: [],
    //           disable_use_in_clips_client_cache: false,
    //           external_media_info: null,
    //           is_fan_club_promo_video: null,
    //           mashup_info: {
    //             can_toggle_mashups_allowed: false,
    //             formatted_mashups_count: null,
    //             has_been_mashed_up: false,
    //             has_nonmimicable_additional_audio: false,
    //             is_creator_requesting_mashup: false,
    //             is_light_weight_check: true,
    //             is_light_weight_reuse_allowed_check: false,
    //             is_pivot_page_available: false,
    //             is_reuse_allowed: false,
    //             mashup_type: null,
    //             mashups_allowed: false,
    //             non_privacy_filtered_mashups_media_count: 0,
    //             privacy_filtered_mashups_media_count: null,
    //             original_media: null,
    //           },
    //           merchandising_pill_info: null,
    //           music_canonical_id: "18479048437008963",
    //           music_info: null,
    //           nux_info: null,
    //           original_sound_info: {
    //             allow_creator_to_rename: true,
    //             audio_asset_id: "577003721993612",
    //             attributed_custom_audio_asset_id: null,
    //             can_remix_be_shared_to_fb: false,
    //             can_remix_be_shared_to_fb_expansion: false,
    //             duration_in_ms: 76787,
    //             formatted_clips_media_count: null,
    //             hide_remixing: true,
    //             ig_artist: {
    //               pk: "2700692569",
    //               pk_id: "2700692569",
    //               id: "2700692569",
    //               username: "adrianhorning",
    //               full_name: "Adrian Horning",
    //               is_private: false,
    //               strong_id__: "2700692569",
    //               is_verified: true,
    //               profile_pic_id: "3311464805325669781_2700692569",
    //               profile_pic_url:
    //                 "https://scontent-ord5-2.cdninstagram.com/v/t51.2885-19/430086429_362220943449758_2621012714660517106_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_cat=102&_nc_ohc=bQwYevo7DQIQ7kNvgHkmQo8&_nc_gid=1dac2e9d15af4574bdbf3fc182281f33&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AYAHLjvYkI0DRhvpmHLOwamApWue1oEEYS0yACVYqY6kIg&oe=6799C629&_nc_sid=c024bc",
    //             },
    //             is_audio_automatically_attributed: false,
    //             is_eligible_for_audio_effects: true,
    //             is_eligible_for_vinyl_sticker: true,
    //             is_explicit: false,
    //             is_original_audio_download_eligible: true,
    //             is_reuse_disabled: false,
    //             is_xpost_from_fb: false,
    //             music_canonical_id: null,
    //             oa_owner_is_music_artist: false,
    //             original_audio_subtype: "default",
    //             original_audio_title: "Original audio",
    //             original_media_id: "3540614075954356349",
    //             progressive_download_url:
    //               "https://video-ord5-3.xx.fbcdn.net/o1/v/t2/f2/m69/AQM4IzTRTVpR8iFIGv-wnFY-NC5gPQf81LkCtmoHTtVrx-CYak-A4bB_fOVFtBskwKUlhqldbtkvi19cPNLRtZam.mp4?strext=1&_nc_cat=107&_nc_sid=8bf8fe&_nc_ht=video-ord5-3.xx.fbcdn.net&_nc_ohc=MrJokVJnELQQ7kNvgHopuvL&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5BVURJT19PTkxZLi5DMy4wLnByb2dyZXNzaXZlX2F1ZGlvIiwieHB2X2Fzc2V0X2lkIjoxMTQxNjI4NDgzNDkzNzExLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=9-4&_nc_zt=28&oh=00_AYCtJfvkJSdvRFBRkVayHxc4BTDSaPDWVx-M1LCkbnlGLQ&oe=6799C35A",
    //             should_mute_audio: false,
    //             time_created: 1736294204,
    //             trend_rank: null,
    //             previous_trend_rank: null,
    //             overlap_duration_in_ms: null,
    //             audio_asset_start_time_in_ms: null,
    //             audio_filter_infos: [],
    //             audio_parts: [],
    //             audio_parts_by_filter: [],
    //             consumption_info: {
    //               display_media_id: null,
    //               is_bookmarked: false,
    //               is_trending_in_clips: false,
    //               should_mute_audio_reason: "",
    //               should_mute_audio_reason_type: null,
    //             },
    //             xpost_fb_creator_info: null,
    //             fb_downstream_use_xpost_metadata: null,
    //           },
    //           originality_info: null,
    //           reusable_text_attribute_string:
    //             "Rebuilt my app with AI and it looks amazing 😍",
    //           reusable_text_info: [
    //             {
    //               id: "17882057871200056",
    //               text: "Rebuilt my app with AI and it looks amazing 😍",
    //               start_time_ms: 0,
    //               end_time_ms: 8624.016666666666,
    //               width: 0.9386666666666666,
    //               height: 0.2515,
    //               offset_x: 0.5008888888888889,
    //               offset_y: 0.22275,
    //               z_index: 0,
    //               rotation_degree: 0,
    //               scale: 1,
    //               alignment: "center",
    //               colors: [
    //                 {
    //                   count: 46,
    //                   hex_rgba_color: "#ffffffff",
    //                 },
    //               ],
    //               text_format_type: "ig_classic",
    //               font_size: 30,
    //               text_emphasis_mode: "inverted",
    //               is_animated: 0,
    //             },
    //           ],
    //           shopping_info: null,
    //           show_achievements: false,
    //           template_info: null,
    //           viewer_interaction_settings: null,
    //         },
    //         can_viewer_save: true,
    //         can_viewer_reshare: true,
    //         shop_routing_user_id: null,
    //         is_organic_product_tagging_eligible: false,
    //         igbio_product: null,
    //         product_suggestions: [],
    //         commerce_integrity_review_decision: "",
    //         view_state_item_type: 128,
    //         is_reuse_allowed: false,
    //         has_more_comments: true,
    //         max_num_visible_preview_comments: 2,
    //         explore_hide_comments: false,
    //         is_open_to_public_submission: false,
    //         url: "https://www.instagram.com/reel/DEiyb48AeB9",
    //       },
    //     },
    //   ],
    //   trimmedResponse: [
    //     {
    //       id: "3658651084127613515_21393171",
    //       code: "DLGI8bShjJL",
    //       taken_at: 1750365371,
    //       caption: {
    //         bit_flags: 0,
    //         created_at: 1750365374,
    //         created_at_utc: 1750365374,
    //         did_report_as_spam: false,
    //         is_ranked_comment: false,
    //         pk: "17978049746850515",
    //         share_enabled: false,
    //         content_type: "comment",
    //         media_id: "3658651084127613515",
    //         status: "Active",
    //         type: 1,
    //         user_id: "21393171",
    //         strong_id__: "17978049746850515",
    //         text: "Always love lunch dates with Jessica👹 use code JANE8 for $8 off a burrito, salad, or bowl at @caferio!! Works for online or in app orders only🤤 #caferiopartner \n\n#utahmom #utahmoms #caferio #lunchdate #frenemies #jane #janeinsane #janeandjessica",
    //         user: {
    //           pk: "21393171",
    //           pk_id: "21393171",
    //           id: "21393171",
    //           full_name: "Jane Williamson",
    //           is_private: false,
    //           is_unpublished: false,
    //           strong_id__: "21393171",
    //           fbid_v2: "17841400515130334",
    //           username: "jane",
    //           is_verified: true,
    //           profile_pic_id: "3583980709961915639_21393171",
    //           profile_pic_url:
    //             "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO6nkuidHFkn5wKFuqqkh4KBP2uRJcyAzPSyreiSIMdwQ&oe=685A6928&_nc_sid=c024bc",
    //         },
    //         is_covered: false,
    //         private_reply_status: 0,
    //       },
    //       play_count: 98536,
    //       ig_play_count: 98536,
    //       comment_count: 116,
    //       like_count: 4946,
    //       display_uri:
    //         "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=c0.469.1206.1206a_dst-jpg_e35_s1080x1080_sh0.08_tt6&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfM1GWvJST--x59bl_jTRXz3VlXk792SE5z8g5aK7XVfmg&oe=685A5AE3&_nc_sid=c024bc",
    //       user: {
    //         fbid_v2: "17841400515130334",
    //         feed_post_reshare_disabled: false,
    //         full_name: "Jane Williamson",
    //         id: "21393171",
    //         is_private: false,
    //         is_unpublished: false,
    //         pk: "21393171",
    //         pk_id: "21393171",
    //         show_account_transparency_details: true,
    //         strong_id__: "21393171",
    //         third_party_downloads_enabled: 2,
    //         account_type: 3,
    //         account_badges: [],
    //         fan_club_info: {
    //           autosave_to_exclusive_highlight: null,
    //           connected_member_count: null,
    //           fan_club_id: null,
    //           fan_club_name: null,
    //           has_created_ssc: null,
    //           has_enough_subscribers_for_ssc: null,
    //           is_fan_club_gifting_eligible: null,
    //           is_fan_club_referral_eligible: null,
    //           is_free_trial_eligible: null,
    //           largest_public_bc_id: null,
    //           subscriber_count: null,
    //           fan_consideration_page_revamp_eligiblity: null,
    //         },
    //         has_anonymous_profile_picture: false,
    //         hd_profile_pic_url_info: {
    //           height: 1024,
    //           url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOEJyPdAZ42YdyG1YR-7nRapm9nsVpE1RZO21Rj7RqoJg&oe=685A6928&_nc_sid=c024bc",
    //           width: 1024,
    //         },
    //         hd_profile_pic_versions: [
    //           {
    //             height: 320,
    //             url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO888FbSp_6dLCzE2xr6dpxWeAOwIFtJGylAF9imBc_Ww&oe=685A6928&_nc_sid=c024bc",
    //             width: 320,
    //           },
    //           {
    //             height: 640,
    //             url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMh6VJd7cNNPzfBIY_-XcXVteZy9FX0ywP9KtL3bUCgXg&oe=685A6928&_nc_sid=c024bc",
    //             width: 640,
    //           },
    //         ],
    //         is_verified: true,
    //         profile_pic_id: "3583980709961915639_21393171",
    //         profile_pic_url:
    //           "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO6nkuidHFkn5wKFuqqkh4KBP2uRJcyAzPSyreiSIMdwQ&oe=685A6928&_nc_sid=c024bc",
    //         transparency_product_enabled: false,
    //         username: "jane",
    //         is_embeds_disabled: false,
    //         eligible_for_text_app_activation_badge: false,
    //       },
    //       owner: {
    //         fbid_v2: "17841400515130334",
    //         feed_post_reshare_disabled: false,
    //         full_name: "Jane Williamson",
    //         id: "21393171",
    //         is_private: false,
    //         is_unpublished: false,
    //         pk: "21393171",
    //         pk_id: "21393171",
    //         show_account_transparency_details: true,
    //         strong_id__: "21393171",
    //         third_party_downloads_enabled: 2,
    //         account_type: 3,
    //         account_badges: [],
    //         fan_club_info: {
    //           autosave_to_exclusive_highlight: null,
    //           connected_member_count: null,
    //           fan_club_id: null,
    //           fan_club_name: null,
    //           has_created_ssc: null,
    //           has_enough_subscribers_for_ssc: null,
    //           is_fan_club_gifting_eligible: null,
    //           is_fan_club_referral_eligible: null,
    //           is_free_trial_eligible: null,
    //           largest_public_bc_id: null,
    //           subscriber_count: null,
    //           fan_consideration_page_revamp_eligiblity: null,
    //         },
    //         has_anonymous_profile_picture: false,
    //         hd_profile_pic_url_info: {
    //           height: 1024,
    //           url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfOEJyPdAZ42YdyG1YR-7nRapm9nsVpE1RZO21Rj7RqoJg&oe=685A6928&_nc_sid=c024bc",
    //           width: 1024,
    //         },
    //         hd_profile_pic_versions: [
    //           {
    //             height: 320,
    //             url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO888FbSp_6dLCzE2xr6dpxWeAOwIFtJGylAF9imBc_Ww&oe=685A6928&_nc_sid=c024bc",
    //             width: 320,
    //           },
    //           {
    //             height: 640,
    //             url: "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfMh6VJd7cNNPzfBIY_-XcXVteZy9FX0ywP9KtL3bUCgXg&oe=685A6928&_nc_sid=c024bc",
    //             width: 640,
    //           },
    //         ],
    //         is_verified: true,
    //         profile_pic_id: "3583980709961915639_21393171",
    //         profile_pic_url:
    //           "https://scontent-mia3-3.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-mia3-3.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=UOwY1iuLY14Q7kNvwE-_Pbu&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO6nkuidHFkn5wKFuqqkh4KBP2uRJcyAzPSyreiSIMdwQ&oe=685A6928&_nc_sid=c024bc",
    //         transparency_product_enabled: false,
    //         username: "jane",
    //         is_embeds_disabled: false,
    //         eligible_for_text_app_activation_badge: false,
    //       },
    //       image_versions2: {
    //         additional_candidates: {
    //           first_frame: {
    //             height: 1136,
    //             url: "https://scontent-mia3-2.cdninstagram.com/v/t51.2885-15/509756727_1033339488952147_2483642205531402615_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-mia3-2.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=lAtAQpMfkscQ7kNvwG2K1tQ&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO5vDBjYhIZ69MsDOuypj1e0Udl-eFM2Wvt1kXxoMmSYQ&oe=685A6B83&_nc_sid=c024bc",
    //             width: 640,
    //           },
    //           igtv_first_frame: {
    //             height: 1136,
    //             url: "https://scontent-mia3-2.cdninstagram.com/v/t51.2885-15/509756727_1033339488952147_2483642205531402615_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi42NDB4MTEzNi5zZHIuZjcxODc4LmFkZGl0aW9uYWxfY292ZXJfZnJhbWUifQ&_nc_ht=scontent-mia3-2.cdninstagram.com&_nc_cat=107&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=lAtAQpMfkscQ7kNvwG2K1tQ&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfO5vDBjYhIZ69MsDOuypj1e0Udl-eFM2Wvt1kXxoMmSYQ&oe=685A6B83&_nc_sid=c024bc",
    //             width: 640,
    //           },
    //           smart_frame: null,
    //         },
    //         candidates: [
    //           {
    //             height: 2144,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e15_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfNOcVmgxqBl5uWJEV0ZRoeIDrmGGzkIUE0epS_sQqBszw&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 1206,
    //           },
    //           {
    //             height: 1920,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfOwN0kYLNHfgABm7xAZej7htYvL58AKkhc0uCpBzo5tqw&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 1080,
    //           },
    //           {
    //             height: 1280,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e35_p720x720_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfNnkYcvk1qRdHEGGsJnVSuygIhEQB1h942I9lMvy7HuRA&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 720,
    //           },
    //           {
    //             height: 1138,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfMmnQEP860MVSjF0Sl4IS5KDWep9bmz9AFAWLU365UCWg&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 640,
    //           },
    //           {
    //             height: 853,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e15_p480x480_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfNK1fVedvBfDc5pQznTxagfYmYDJWgsE9o1QIA-W6mTig&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 480,
    //           },
    //           {
    //             height: 569,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e15_p320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfO_vNjWPjFuhOZpSSNDsyEKx9_UfJnTxq7jsk5lKZMDeg&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 320,
    //           },
    //           {
    //             height: 427,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e15_p240x240_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfOpWdaSHxKoV1iCCFCiGv7EvIOaYs_rLv111sWgO0FKYg&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 240,
    //           },
    //           {
    //             height: 267,
    //             url: "https://scontent-mia5-1.cdninstagram.com/v/t51.2885-15/503605871_18504064801017172_471236201352335477_n.jpg?stp=dst-jpg_e15_p150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLmltYWdlX3VybGdlbi4xMjA2eDIxNDQuc2RyLmY3NTc2MS5kZWZhdWx0X2NvdmVyX2ZyYW1lIn0&_nc_ht=scontent-mia5-1.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=US-URl7qKBgQ7kNvwHWPMJN&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&ig_cache_key=MzY1ODY1MTA4NDEyNzYxMzUxNTE4NTA0MDY0Nzk4MDE3MTcy.3-ccb7-5&oh=00_AfOmK-eM7nX_HHHYL2SASPmAj-jJnP7Oo9HuY93aMF-bUg&oe=685A5AE3&_nc_sid=c024bc",
    //             width: 150,
    //           },
    //         ],
    //         scrubber_spritesheet_info_candidates: {
    //           default: {
    //             file_size_kb: 465,
    //             max_thumbnails_per_sprite: 105,
    //             rendered_width: 96,
    //             sprite_height: 1246,
    //             sprite_urls: [
    //               "https://scontent-mia3-1.cdninstagram.com/v/t51.2885-15/504011933_9170798372956554_8280585939309700917_n.jpg?_nc_ht=scontent-mia3-1.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2QGUG6cyFT6aA6arO_Jvm_Fz5eiuutulMPG0ntMCu1WLUz8-oopoyesItt8ETceNIYM&_nc_ohc=DUhfRbgIuy8Q7kNvwFODOlk&_nc_gid=A7_IXEhkSE_60d2w4jParw&edm=ACHbZRIBAAAA&ccb=7-5&oh=00_AfPyDOT9ReD2rrLN4UCrNEpRA11qukAlbB9SlLIilN3jbg&oe=685A63A2&_nc_sid=c024bc",
    //             ],
    //             sprite_width: 1500,
    //             thumbnail_duration: 0.9174571428571429,
    //             thumbnail_height: 178,
    //             thumbnail_width: 100,
    //             thumbnails_per_row: 15,
    //             total_thumbnail_num_per_sprite: 105,
    //             video_length: 96.333,
    //           },
    //         },
    //       },
    //       url: "https://www.instagram.com/reel/DLGI8bShjJL/",
    //     },
    //   ],
    //   params: [
    //     {
    //       name: "user_id",
    //       type: "string",
    //       required: false,
    //       description: "Instagram user id",
    //       placeholder: "2700692569",
    //     },
    //     {
    //       name: "handle",
    //       type: "string",
    //       required: false,
    //       description: "Instagram handle",
    //       placeholder: "jane",
    //     },
    //     {
    //       name: "amount",
    //       type: "number",
    //       required: false,
    //       description: "Number of reels to fetch (default: 12)",
    //       placeholder: 12,
    //     },
    //     {
    //       name: "trim",
    //       type: "boolean",
    //       required: false,
    //       description:
    //         "Set to true for a trimmed down version of the response",
    //       placeholder: "false",
    //     },
    //   ],
    // },
    {
      name: "Story Highlights",
      method: "GET",
      description: "Get up to 10 story highlights visible without signing in. No pagination. Cropped covers are available; full-size covers are null.",
      fullDescription:
        "Returns up to 10 story highlight albums visible on Instagram without signing in. This is the available logged-out list, not a guarantee of every highlight on the account. Pagination is not available. Each highlight includes its ID, title, cropped cover URL, and owner info with username and profile picture. The full-size cover_media.thumbnail_src field is null because Instagram does not supply it; use cover_media_cropped_thumbnail.url for the available cover image. Accepts either a user_id or handle; providing user_id yields faster responses. If Instagram explicitly blocks handle lookup, age restrictions return HTTP 403 with message 'Profile is age restricted'; restricted profiles return HTTP 404 with message 'Profile is restricted'; confirmed unavailable profiles return HTTP 404 with message 'Profile is unavailable on Instagram'. These responses keep success: true to indicate a confirmed profile state, include an error field, and charge no credits. Check the HTTP status and error field, not success alone.",
      path: "/v1/instagram/user/highlights",
      errorResponseExamples: {
        403: {
          success: true,
          credits_remaining: 100,
          credits_charged: 0,
          handle: "example_profile",
          userId: null,
          age_restricted: true,
          error: "forbidden",
          errorStatus: 403,
          message: "Profile is age restricted",
        },
        404: {
          success: true,
          credits_remaining: 100,
          credits_charged: 0,
          handle: "example_profile",
          userId: null,
          error: "not_found",
          errorStatus: 404,
          message: "Profile is restricted",
        },
      },
      sampleResponse: {
        success: true,
        credits_remaining: 100,
        credits_charged: 1,
        highlights: [
          {
            __typename: "GraphHighlightReel",
            id: "18067016518767507",
            cover_media: {
              thumbnail_src: null,
            },
            cover_media_cropped_thumbnail: {
              url: "https://scontent-atl3-1.cdninstagram.com/v/t51.2885-15/479737232_1405856350793820_7928432152706230890_n.jpg?stp=c0.202.640.640a_dst-jpg_e15_s150x150_tt6&_nc_ht=scontent-atl3-1.cdninstagram.com&_nc_cat=100&_nc_oc=Q6cZ2QFp33CnPIjTITbJL483a_ZGgbaCZ_M2CLjXKDaTtNtjnH0vMIJHdZhYlMp8pitL7H0&_nc_ohc=yQlHN7CDZ7IQ7kNvwFL7xsz&_nc_gid=_FojUPY_PyEb8t9oWJExMQ&edm=AGW0Xe4BAAAA&ccb=7-5&oh=00_AfL4zidNtWdVh-3T2E2qOiLS4ks_Z9UbmTSFbCX3SFmbBg&oe=682184F5&_nc_sid=94fea1",
            },
            owner: {
              __typename: "GraphUser",
              id: "21393171",
              profile_pic_url:
                "https://scontent-atl3-2.cdninstagram.com/v/t51.2885-19/482782944_496357423346018_5818268903424754264_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_ht=scontent-atl3-2.cdninstagram.com&_nc_cat=1&_nc_oc=Q6cZ2QFp33CnPIjTITbJL483a_ZGgbaCZ_M2CLjXKDaTtNtjnH0vMIJHdZhYlMp8pitL7H0&_nc_ohc=mi86alqirjwQ7kNvwHuN1wX&_nc_gid=_FojUPY_PyEb8t9oWJExMQ&edm=AGW0Xe4BAAAA&ccb=7-5&oh=00_AfLoz8BQ5BXQz1Wm0goIWDxkdw5Z1aNbJGXk8ak6YZ8pzQ&oe=68218068&_nc_sid=94fea1",
              username: "jane",
            },
            title: "GRWM chats",
          },
        ],
      },
      params: [
        {
          name: "user_id",
          type: "string",
          description: "Numeric Instagram user ID; faster than using a handle.",
          fullDescription: "Instagram user id. Use for faster response times.",
          placeholder: "2700692569",
        },
        {
          name: "handle",
          type: "string",
          description:
            "Instagram handle; use user_id for faster responses.",
          fullDescription: "Instagram handle. Use user_id for faster response times.",
          placeholder: "jane",
        },
      ],
    },
    {
      name: "Highlights Details",
      method: "GET",
      description: "Get a highlight's stories from Instagram's public web source. Legacy metadata such as created_at, media_count and media_ids is omitted; other metadata can be missing.",
      fullDescription:
        "Returns a highlight's title, cover URL, user info and available stories from Instagram's public web source. Legacy metadata including created_at, media_count and media_ids is omitted; cover details, owner details, video dimensions and some flags may also be missing. Story timestamps remain in items[].taken_at, with image/video URLs and link stickers when available; image stories can have null video fields. Missing metadata is not filled with defaults. The example shows a subset of stories and fields, with illustrative media and link URLs.",
      path: "/v1/instagram/user/highlight/detail",
      params: [
        {
          name: "id",
          type: "string",
          description: "Story highlight ID.",
          fullDescription: "The ID of the highlight to get details for",
          placeholder: "18067016518767507",
        },
      ],
      sampleResponse: {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "can_reshare": true,
        "cover_media": {
          "cropped_image_version": {
            "url": "https://example.com/instagram/highlight-cover.jpg"
          },
          "full_image_version": null
        },
        "id": "highlight:18067016518767507",
        "is_fit_green": true,
        "items": [
          {
            "boost_unavailable_identifier": null,
            "boost_unavailable_reason": null,
            "can_reply": false,
            "can_reshare": true,
            "can_see_insights_as_brand": false,
            "caption": null,
            "code": "DGYvHVDxEzZ",
            "has_audio": true,
            "has_translation": false,
            "id": "3573813516152622297_21393171",
            "ig_media_sharing_disabled": false,
            "image_versions2": {
              "candidates": [
                {
                  "height": 1136,
                  "url": "https://example.com/instagram/story-3573813516152622297.jpg",
                  "width": 640
                }
              ]
            },
            "is_dash_eligible": 1,
            "is_paid_partnership": false,
            "is_story_edited": false,
            "media_overlay_info": null,
            "media_type": 2,
            "number_of_qualities": 4,
            "original_height": 1920,
            "original_width": 1080,
            "pk": "3573813516152622297",
            "product_type": "story",
            "sharing_friction_info": {
              "bloks_app_url": null,
              "should_have_sharing_friction": false
            },
            "story_link_stickers": null,
            "taken_at": 1740251781,
            "user": {
              "id": "21393171",
              "is_private": false,
              "is_verified": true,
              "pk": "21393171",
              "profile_pic_url": "https://example.com/instagram/profile.jpg",
              "username": "jane"
            },
            "video_duration": 47.901,
            "video_versions": [
              {
                "type": 101,
                "url": "https://example.com/instagram/story-3573813516152622297.mp4"
              }
            ]
          },
          {
            "boost_unavailable_identifier": null,
            "boost_unavailable_reason": null,
            "can_reply": false,
            "can_reshare": true,
            "can_see_insights_as_brand": false,
            "caption": null,
            "code": "DHWIzvEx264",
            "has_audio": null,
            "has_translation": false,
            "id": "3591096492485996216_21393171",
            "ig_media_sharing_disabled": false,
            "image_versions2": {
              "candidates": [
                {
                  "height": 2144,
                  "url": "https://example.com/instagram/story-3591096492485996216.jpg",
                  "width": 1206
                }
              ]
            },
            "is_dash_eligible": null,
            "is_paid_partnership": false,
            "is_story_edited": false,
            "media_overlay_info": null,
            "media_type": 1,
            "number_of_qualities": null,
            "original_height": 2144,
            "original_width": 1206,
            "pk": "3591096492485996216",
            "product_type": "story",
            "sharing_friction_info": {
              "bloks_app_url": null,
              "should_have_sharing_friction": false
            },
            "story_link_stickers": [
              {
                "height": 0.055130597014925,
                "id": "18045768950368288",
                "rotation": 0,
                "story_link": {
                  "url": "https://example.com/products/story-link"
                },
                "width": 0.44046434494196,
                "x": 0.53814264553696,
                "y": 0.88568097014925
              }
            ],
            "taken_at": 1742312081,
            "user": {
              "id": "21393171",
              "is_private": false,
              "is_verified": true,
              "pk": "21393171",
              "profile_pic_url": "https://example.com/instagram/profile.jpg",
              "username": "jane"
            },
            "video_duration": null,
            "video_versions": null
          }
        ],
        "latest_reel_media": 1752681624,
        "reel_type": "highlight_reel",
        "seen": null,
        "title": "GRWM chats",
        "user": {
          "id": "21393171",
          "interop_messaging_user_fbid": "119713162748634",
          "is_private": false,
          "is_verified": true,
          "pk": "21393171",
          "profile_pic_url": "https://example.com/instagram/profile.jpg",
          "transparency_product_enabled": false,
          "username": "jane"
        }
      },
    },
    {
      name: "Profile Post Count",
      method: "GET",
      description: "Get a profile's post count. Estimates require allow_estimated=true; otherwise estimate-only results return an uncharged 422.",
      fullDescription:
        "Returns the post count shown on a public Instagram profile. Use this endpoint when Profile returns media_count as null or edge_owner_to_timeline_media.count contains only the current batch size. This endpoint makes a separate Instagram profile-page request so it does not add latency to the main Profile endpoint. Full values such as 12,345 Posts return the exact integer with is_estimated set to false. For profiles with more than 10,000 posts, Instagram may expose only a compact value such as 12K Posts or 1.2M Posts. Set allow_estimated=true to return the scaled integer with is_estimated set to true. Estimated counts are opt-in: when allow_estimated is omitted or false, the endpoint returns an uncharged 422 response explaining that exact precision is unavailable. If Instagram omits the count entirely, the endpoint returns an error without deducting a credit.",
      path: "/v1/instagram/profile/post-count",
      params: [
        {
          name: "handle",
          type: "string",
          required: true,
          placeholder: "lifestyleperfume",
          description: "Instagram handle",
        },
        {
          name: "allow_estimated",
          type: "boolean",
          required: false,
          placeholder: false,
          description:
            "Set to true to accept scaled estimates for abbreviated counts above 10,000 posts. Defaults to false; estimate-only results then return an uncharged 422.",
          fullDescription: "Set to true to return scaled estimates when Instagram abbreviates counts for profiles with more than 10,000 posts. Defaults to false; false or omitted returns an uncharged 422 when only an estimate is available.",
        },
      ],
      sampleResponse: {
        success: true,
        credits_remaining: 100,
        credits_charged: 1,
        handle: "lifestyleperfume",
        media_count: 2774,
        is_estimated: false,
      },
    },
    {
      name: "Embed HTML",
      method: "GET",
      description: "Get the HTML embed for an Instagram profile.",
      fullDescription:
        "Returns the raw HTML embed snippet for an Instagram user's profile widget. The response contains a single html string that can be inserted into a webpage to render an embeddable Instagram profile card. Requires the user's handle as input.",
      path: "/v1/instagram/user/embed",
      sampleResponse: {
        success: true,
        html: '<!DOCTYPE html>\n<html lang="en" id="facebook" class="no_js">\n<head><meta charset="utf-8.....',
      },
      params: [
        {
          name: "handle",
          type: "string",
          description: "Instagram handle",
          placeholder: "jane",
          required: true,
        },
      ],
    },
  ],
};