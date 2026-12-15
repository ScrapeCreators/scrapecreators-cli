export const flickrApis = {
  "id": "flickr",
  "name": "Flickr",
  "description": "Search Flickr and fetch public posts, profiles, and user uploads.",
  "endpoints": [
    {
      "name": "Search",
      "method": "GET",
      "path": "/v1/flickr/search",
      "description": "Search public Flickr posts by keyword.",
      "fullDescription": "Searches the public Flickr website. Use cursor to fetch the next page with the same query. Search ranking can shift between requests, so some results can repeat. List results can omit fields available in Post. The example shows one result from the page.",
      "paginationField": "cursor",
      "params": [
        {
          "name": "query",
          "type": "string",
          "description": "Keyword or phrase to search for.",
          "placeholder": "redwood",
          "required": true
        },
        {
          "name": "cursor",
          "type": "string",
          "description": "Cursor from the previous response. Reuse the original query or profile URL.",
          "placeholder": "2"
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "posts": [
          {
            "id": "3447293284",
            "url": "https://www.flickr.com/photos/84265607%40N00/3447293284/",
            "title": "Redwood",
            "description": "Redwood",
            "media_type": "photo",
            "author": {
              "id": "84265607@N00",
              "handle": "84265607@N00",
              "name": "tina negus",
              "url": "https://www.flickr.com/people/84265607%40N00/"
            },
            "license_id": 0,
            "date_posted": null,
            "date_taken": null,
            "view_count": null,
            "favorite_count": 25,
            "comment_count": 11,
            "images": {
              "sq": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_s.jpg",
                "width": 75,
                "height": 75
              },
              "q": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_q.jpg",
                "width": 150,
                "height": 150
              },
              "t": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_t.jpg",
                "width": 100,
                "height": 100
              },
              "s": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_m.jpg",
                "width": 240,
                "height": 240
              },
              "n": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_n.jpg",
                "width": 320,
                "height": 320
              },
              "w": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_w.jpg",
                "width": 400,
                "height": 400
              },
              "m": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b.jpg",
                "width": 500,
                "height": 500
              },
              "z": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_z.jpg",
                "width": 640,
                "height": 640
              },
              "c": {
                "url": "https://live.staticflickr.com/3301/3447293284_20565d655b_c.jpg",
                "width": 800,
                "height": 800
              }
            }
          }
        ],
        "cursor": "2",
        "has_more": true
      }
    },
    {
      "name": "Post",
      "method": "GET",
      "path": "/v1/flickr/post",
      "description": "Get a public Flickr post by URL.",
      "fullDescription": "Returns the post title, description, author, license, tags, dates, engagement counts, and image URLs when Flickr exposes them. This endpoint returns image links and does not download or rehost original files.",
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Full public Flickr post URL.",
          "placeholder": "https://www.flickr.com/photos/library_of_congress/55703052260/",
          "required": true
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "id": "55703052260",
        "url": "https://www.flickr.com/photos/library_of_congress/55703052260/",
        "title": "Susa Young Gates, portrait bust, photo by Johnson, Salt Lake (LOC)",
        "description": "Bain News Service,, publisher.\n\nSusa Young Gates, portrait bust, photo by Johnson, Salt Lake\n\n[no date recorded on caption card]\n\n1 negative : glass ; 5 x 7 in. or smaller.\n\n<b>Notes:\n</b> Title from unverified data provided by the Bain News Service on the negatives or caption cards.\nForms part of: George Grantham Bain Collection (Library of Congress).\n\n<b>Format:</b> Glass negatives.\n\n<b>Rights Info:</b> No known restrictions on publication. For more information, see George Grantham Bain Collection - Rights and Restrictions Information <a href=\"https://www.loc.gov/rr/print/res/274_bain.html\" rel=\"noreferrer nofollow\">www.loc.gov/rr/print/res/274_bain.html</a>\n\n<b>Repository:</b> Library of Congress, Prints and Photographs Division, Washington, D.C. 20540 USA, <a href=\"http://hdl.loc.gov/loc.pnp/pp.print\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/pp.print</a>\n\n<b>Part Of:</b> Bain News Service photograph collection (DLC)  2005682517\n\nGeneral information about the George Grantham Bain Collection is available at <a href=\"http://hdl.loc.gov/loc.pnp/pp.ggbain\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/pp.ggbain</a>\n\n<b>Higher resolution image is available (Persistent URL):</b> <a href=\"http://hdl.loc.gov/loc.pnp/ggbain.00910\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/ggbain.00910</a>\n\n<b>Call Number:</b> LC-B2- 159-3\n",
        "media_type": "photo",
        "author": {
          "id": "8623220@N02",
          "handle": "library_of_congress",
          "name": "The Library of Congress",
          "url": "https://www.flickr.com/people/library_of_congress/"
        },
        "license_id": 7,
        "date_posted": "2026-12-11T15:06:16.000Z",
        "date_taken": null,
        "view_count": 777,
        "favorite_count": 3,
        "comment_count": 1,
        "images": {
          "sq": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_s.jpg",
            "width": 75,
            "height": 75
          },
          "q": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_q.jpg",
            "width": 150,
            "height": 150
          },
          "t": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_t.jpg",
            "width": 74,
            "height": 100
          },
          "s": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_m.jpg",
            "width": 177,
            "height": 240
          },
          "n": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_n.jpg",
            "width": 236,
            "height": 320
          },
          "w": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_w.jpg",
            "width": 295,
            "height": 400
          },
          "m": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7.jpg",
            "width": 369,
            "height": 500
          },
          "z": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_z.jpg",
            "width": 473,
            "height": 640
          },
          "c": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_c.jpg",
            "width": 591,
            "height": 800
          },
          "l": {
            "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_b.jpg",
            "width": 756,
            "height": 1024
          }
        },
        "license": {
          "name": "No known copyright restrictions",
          "url": "https://www.flickr.com/commons/usage/"
        },
        "tags": [
          "libraryofcongress",
          "dc:identifier=httphdllocgovlocpnpggbain00910"
        ]
      }
    },
    {
      "name": "Profile",
      "method": "GET",
      "path": "/v1/flickr/profile",
      "description": "Get a public Flickr profile by URL.",
      "fullDescription": "Returns the profile name, bio, avatar, website, and public counts when available. Accepts a Flickr profile or photostream URL.",
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Flickr profile or photostream URL.",
          "placeholder": "https://www.flickr.com/people/library_of_congress/",
          "required": true
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "id": "8623220@N02",
        "handle": "library_of_congress",
        "url": "https://www.flickr.com/people/library_of_congress/",
        "username": "The Library of Congress",
        "name": "The Library of Congress",
        "avatar_url": "https://farm66.staticflickr.com/65535/buddyicons/8623220@N02_l.jpg?1737061632#8623220@N02",
        "bio": "<b>Yes. We really are THE Library of Congress.</b>\n\nWe invited your tags and comments and you responded. Wow, did you <a href=\"http://www.loc.gov/blog/?p=237?loclr=flik\" rel=\"noreferrer nofollow\">respond</a>! \n<b>Thank You</b>.  The identifying information is appreciated--many of our old photos came to us with very little description.  \n\nWe placed only one tag (&quot;Library of Congress&quot;) and two machine tags on each photo when we loaded them. Any other tags you see were added by the community; we are generally not controlling the content of Flickr tags, notes and comments (read our <a href=\"https://www.loc.gov/legal/comment-and-posting-policy?loclr=flik\" rel=\"noreferrer nofollow\">comment and posting policy</a>).  \n\nFor more details on what we are doing, FAQs are available on the <a href=\"http://www.loc.gov/rr/print/flickr_pilot_faq.html?loclr=flik\" rel=\"noreferrer nofollow\">photos</a> and <a href=\"http://www.loc.gov/rr/news/flickr/flickrFAQ.html?loclr=flik\" rel=\"noreferrer nofollow\">newspapers</a> and we are updating them as we learn more from our pilot.\n\n<b>What is the Library of Congress?</b>\n\nWe serve as the national library for the United States, based in Washington, DC. With more than 167 million items preserved on approximately 838 miles of bookshelves, we're also the world's largest library.\n\nIn addition to books, we have photos, maps, databases, movies, sound recordings, sheet music, manuscripts, and information in many other formats. Millions of items are online, and the full array of collections is available in DC, right across from the U.S. Capitol building \n\n<b>What are photographs doing in a library?</b>\n\nWe've been acquiring photos since the mid-1800s when photography was the hot new technology. Because images represent life and the world so vividly, people have long enjoyed exploring our visual collections. Looking at pictures opens new windows to understanding both the past and the present. Favorite photos are often incorporated in books, TV shows, homework assignments, scholarly articles, family histories, and much more. \n\nThe Prints &amp; Photographs Division takes care of  14 million of the Library's pictures and features more than 1 million through online catalogs. Offering historical photo collections through Flickr is a welcome opportunity to share some of our most popular images more widely.\n\n<b>REMINDER:</b> The mission of the Library of Congress is to engage, inspire, and inform Congress and the American people with a universal and enduring source of knowledge and creativity.  The Library offers broad public access to a wide range of information, including historical materials that may contain offensive language or negative stereotypes. Such materials must be viewed in the context of the relevant time period. The Library of Congress does not endorse the views expressed in such materials.\n\n\n<b>To learn more about us ...</b>\n\nFollow <a href=\"https://www.flickr.com/photos/library-of-congress-life/\" rel=\"noreferrer nofollow\"> Library of Congress Life on Flickr</a>\n\nRead our <a href=\"http://blogs.loc.gov?loclr=flik\" rel=\"noreferrer nofollow\">blogs:</a>\n\n* Picture This: Library of Congress Prints &amp; Photos <a href=\"http://blogs.loc.gov/picturethis/?loclr=flik\" rel=\"noreferrer nofollow\">blog</a>\n\n* The Library of Congress <a href=\"http://blogs.loc.gov/loc/?loclr=flik\" rel=\"noreferrer nofollow\">blog</a>\n\nFollow us on  <a href=\"http://www.twitter.com/librarycongress/\" rel=\"noreferrer nofollow\">Twitter</a>\n\nFollow us on  <a href=\"http://www.facebook.com/libraryofcongress/\" rel=\"noreferrer nofollow\">Facebook</a>\n\nFollow us on  <a href=\"http://www.pinterest.com/LibraryCongress/\" rel=\"noreferrer nofollow\">Pinterest</a>\n\nFollow us on  <a href=\"http://www.instagram.com/LibraryCongress/\" rel=\"noreferrer nofollow\">Instagram</a>\n\nExplore the <a href=\"http://www.loc.gov/?loclr=flik\" rel=\"noreferrer nofollow\">Library's Web site</a>\n\nVisit the <a href=\"http://www.loc.gov/rr/print/?loclr=flik\" rel=\"noreferrer nofollow\">Prints &amp; Photographs Reading Room</a>\n\nVisit the <a href=\"http://www.loc.gov/rr/news/?loclr=flik\" rel=\"noreferrer nofollow\">Newspaper &amp; Current Periodical Reading Room</a>\n\nVisit the <a href=\"http://www.loc.gov/rr/perform/?loclr=flik\" rel=\"noreferrer nofollow\">Performing Arts Reading Room</a>\n\nCheck out the <a href=\"http://www.loc.gov/rr/print/flickr_pilot_faq.html?loclr=flik\" rel=\"noreferrer nofollow\">FAQs</a> for the historic photos in the Flickr project  ...\n\nCheck out the <a href=\"http://www.loc.gov/rr/news/flickr/flickrFAQ.html?loclr=flik\" rel=\"noreferrer nofollow\">FAQs</a> for the historic newspapers in the Flickr project.",
        "location": "Washington, DC, United States",
        "website": "http://www.loc.gov/",
        "joined_at": "2007-06-01T19:45:07.000Z",
        "is_pro": true,
        "photo_count": 45985,
        "follower_count": 76113,
        "following_count": 110
      }
    },
    {
      "name": "User Posts",
      "method": "GET",
      "path": "/v1/flickr/user/posts",
      "description": "List a Flickr profile’s public posts, newest first.",
      "fullDescription": "Uses Flickr’s public search filtered to the profile owner. For large accounts, Flickr exposes up to 4,000 results through this surface, so this is not a full archive export. Use cursor with the same profile URL. The example shows one result from the page.",
      "paginationField": "cursor",
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Flickr profile or photostream URL.",
          "placeholder": "https://www.flickr.com/people/library_of_congress/",
          "required": true
        },
        {
          "name": "cursor",
          "type": "string",
          "description": "Cursor from the previous response. Reuse the original query or profile URL.",
          "placeholder": "2"
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "posts": [
          {
            "id": "55703052260",
            "url": "https://www.flickr.com/photos/library_of_congress/55703052260/",
            "title": "Susa Young Gates, portrait bust, photo by Johnson, Salt Lake (LOC)",
            "description": "Bain News Service,, publisher.\n\nSusa Young Gates, portrait bust, photo by Johnson, Salt Lake\n\n[no date recorded on caption card]\n\n1 negative : glass ; 5 x 7 in. or smaller.\n\n<b>Notes:\n</b> Title from unverified data provided by the Bain News Service on the negatives or caption cards.\nForms part of: George Grantham Bain Collection (Library of Congress).\n\n<b>Format:</b> Glass negatives.\n\n<b>Rights Info:</b> No known restrictions on publication. For more information, see George Grantham Bain Collection - Rights and Restrictions Information <a href=\"https://www.loc.gov/rr/print/res/274_bain.html\" rel=\"noreferrer nofollow\">www.loc.gov/rr/print/res/274_bain.html</a>\n\n<b>Repository:</b> Library of Congress, Prints and Photographs Division, Washington, D.C. 20540 USA, <a href=\"http://hdl.loc.gov/loc.pnp/pp.print\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/pp.print</a>\n\n<b>Part Of:</b> Bain News Service photograph collection (DLC)  2005682517\n\nGeneral information about the George Grantham Bain Collection is available at <a href=\"http://hdl.loc.gov/loc.pnp/pp.ggbain\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/pp.ggbain</a>\n\n<b>Higher resolution image is available (Persistent URL):</b> <a href=\"http://hdl.loc.gov/loc.pnp/ggbain.00910\" rel=\"noreferrer nofollow\">hdl.loc.gov/loc.pnp/ggbain.00910</a>\n\n<b>Call Number:</b> LC-B2- 159-3\n",
            "media_type": "photo",
            "author": {
              "id": "8623220@N02",
              "handle": "library_of_congress",
              "name": "The Library of Congress",
              "url": "https://www.flickr.com/people/library_of_congress/"
            },
            "license_id": 7,
            "date_posted": null,
            "date_taken": null,
            "view_count": null,
            "favorite_count": 3,
            "comment_count": 1,
            "images": {
              "sq": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_s.jpg",
                "width": 75,
                "height": 75
              },
              "q": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_q.jpg",
                "width": 150,
                "height": 150
              },
              "t": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_t.jpg",
                "width": 74,
                "height": 100
              },
              "s": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_m.jpg",
                "width": 177,
                "height": 240
              },
              "n": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_n.jpg",
                "width": 236,
                "height": 320
              },
              "w": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_w.jpg",
                "width": 295,
                "height": 400
              },
              "m": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7.jpg",
                "width": 369,
                "height": 500
              },
              "z": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_z.jpg",
                "width": 473,
                "height": 640
              },
              "c": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_c.jpg",
                "width": 591,
                "height": 800
              },
              "l": {
                "url": "https://live.staticflickr.com/65535/55703052260_23a9188bf7_b.jpg",
                "width": 756,
                "height": 1024
              }
            }
          }
        ],
        "cursor": "2",
        "has_more": true
      }
    }
  ]
};
