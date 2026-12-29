export const gabApis = {
  "id": "gab",
  "name": "Gab",
  "description": "Search public Gab posts and retrieve profiles, profile timelines, and individual posts.",
  "endpoints": [
    {
      "name": "Search",
      "method": "GET",
      "path": "/v1/gab/search",
      "description": "Search public Gab posts by keyword.",
      "fullDescription": "Returns posts from Gab’s native keyword search. Follow the returned cursor with the same query. Coverage is limited to what Gab returns. Empty results still cost 1 credit. The example shows one result from the page.",
      "credits": 1,
      "params": [
        {
          "name": "query",
          "type": "string",
          "description": "Keyword or phrase to search for (up to 250 characters).",
          "placeholder": "gardening",
          "required": true
        },
        {
          "name": "cursor",
          "type": "string",
          "description": "Cursor from the previous response. Return this cursor with the same query.",
          "placeholder": "2"
        }
      ],
      "paginationField": "cursor",
      "sampleResponse": {
        "success": true,
        "credits_remaining": 100,
        "credits_charged": 1,
        "posts": [
          {
            "id": "117866905322269702",
            "url": "https://gab.com/AnnieGaddis/posts/117866905322269702",
            "created_at": "2026-12-29T01:04:05.765Z",
            "content": "<p><strong>🌿  For my Vegetable Gardening followers:</strong><br /><strong>Strawberry and Asperigus Companion planting....</strong><br /><strong>NOTE: turn OFF the sound!</strong><br /><strong><a href=\"https://youtube.com/shorts/Bu_dCVZEQrI?si=dSjVeWe4bvI15yj9\" rel=\"nofollow noopener\" target=\"_blank\"><span class=\"invisible\">https://</span>youtube.com/shorts/Bu_dCVZEQrI?si=dSjVeWe4bvI<span class=\"invisible\">15yj9</span><span class=\"ellipsis\"></span></a></strong></p>",
            "visibility": "public",
            "author": {
              "id": "6540375",
              "username": "AnnieGaddis",
              "display_name": "Annie Gaddis",
              "url": "https://gab.com/AnnieGaddis",
              "avatar": "https://m3.gab.com/accounts/avatars/006/540/375/original/76dd62cb63029c3e.jpg",
              "is_verified": false
            },
            "replies_count": 0,
            "reblogs_count": 0,
            "favourites_count": 0,
            "quotes_count": 0,
            "reblog_of_id": null,
            "quote_of_id": null,
            "media_attachments": [],
            "reblog": null
          }
        ],
        "cursor": "2",
        "has_more": true
      }
    },
    {
      "name": "Profile",
      "method": "GET",
      "path": "/v1/gab/profile",
      "description": "Get a public Gab profile by URL.",
      "fullDescription": "Returns the account ID, profile name, bio HTML, avatar, and public counts.",
      "credits": 1,
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Public Gab profile URL.",
          "placeholder": "https://gab.com/AnnieGaddis",
          "required": true
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 95,
        "credits_charged": 1,
        "id": "6540375",
        "username": "AnnieGaddis",
        "display_name": "Annie Gaddis",
        "url": "https://gab.com/AnnieGaddis",
        "created_at": "2023-12-14T21:36:46.703Z",
        "note": "<p>Born-again Tomboy. Love God, Country, Bible, Clean Humor. Keyboard Warrior Q and 47, Organic Gardener, Raises Chickens, Wants to build a self-sustaining shelter for Traveling Evangelists. Shares the Gospel.</p>",
        "avatar": "https://m3.gab.com/accounts/avatars/006/540/375/original/76dd62cb63029c3e.jpg",
        "header": "https://m3.gab.com/accounts/headers/006/540/375/original/0046fb9aa963086d.png",
        "followers_count": 73,
        "following_count": 24,
        "statuses_count": 30266,
        "is_verified": false
      }
    },
    {
      "name": "Profile Posts",
      "method": "GET",
      "path": "/v1/gab/user/posts",
      "description": "List a Gab profile’s public posts, newest first.",
      "fullDescription": "Returns the public timeline, including reposts. A repost keeps its own ID and author; its public original appears in reblog when Gab returns it. Follow the returned cursor with the same profile URL. A full page can return a cursor even when the next page is empty. This is not a complete archive, and empty results still cost 1 credit. The example shows one result from the page.",
      "credits": 1,
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Public Gab profile URL.",
          "placeholder": "https://gab.com/AnnieGaddis",
          "required": true
        },
        {
          "name": "cursor",
          "type": "string",
          "description": "Cursor from the previous response. Return this cursor with the same profile URL.",
          "placeholder": "117866905322269702"
        }
      ],
      "paginationField": "cursor",
      "sampleResponse": {
        "success": true,
        "credits_remaining": 94,
        "credits_charged": 1,
        "posts": [
          {
            "id": "117866905322269702",
            "url": "https://gab.com/AnnieGaddis/posts/117866905322269702",
            "created_at": "2026-12-29T01:04:05.765Z",
            "content": "<p><strong>🌿  For my Vegetable Gardening followers:</strong><br /><strong>Strawberry and Asperigus Companion planting....</strong><br /><strong>NOTE: turn OFF the sound!</strong><br /><strong><a href=\"https://youtube.com/shorts/Bu_dCVZEQrI?si=dSjVeWe4bvI15yj9\" rel=\"nofollow noopener\" target=\"_blank\"><span class=\"invisible\">https://</span>youtube.com/shorts/Bu_dCVZEQrI?si=dSjVeWe4bvI<span class=\"invisible\">15yj9</span><span class=\"ellipsis\"></span></a></strong></p>",
            "visibility": "public",
            "author": {
              "id": "6540375",
              "username": "AnnieGaddis",
              "display_name": "Annie Gaddis",
              "url": "https://gab.com/AnnieGaddis",
              "avatar": "https://m3.gab.com/accounts/avatars/006/540/375/original/76dd62cb63029c3e.jpg",
              "is_verified": false
            },
            "replies_count": 0,
            "reblogs_count": 0,
            "favourites_count": null,
            "quotes_count": 0,
            "reblog_of_id": null,
            "quote_of_id": null,
            "media_attachments": [],
            "reblog": null
          }
        ],
        "cursor": "117866905322269702",
        "has_more": true
      }
    },
    {
      "name": "Post",
      "method": "GET",
      "path": "/v1/gab/post",
      "description": "Get a public Gab post by URL.",
      "fullDescription": "Returns post HTML, author, engagement counts, and available media links. Gab may omit some counts or media. Links are not downloaded or rehosted.",
      "credits": 1,
      "params": [
        {
          "name": "url",
          "type": "string",
          "description": "Public Gab post URL.",
          "placeholder": "https://gab.com/OrganicREV/posts/117869779357979248",
          "required": true
        }
      ],
      "sampleResponse": {
        "success": true,
        "credits_remaining": 96,
        "credits_charged": 1,
        "id": "117869779357979248",
        "url": "https://gab.com/OrganicREV/posts/117869779357979248",
        "created_at": "2026-12-29T13:15:00.066Z",
        "content": "<p>🟤 It&#39;s SPE Day, and we&#39;re giving it away.</p><p>Buy any Organic REV today and get a 1 lb bag of SPE FREE, for every bottle.<br />Buy one, get one. Buy two, get two. 🌱</p><p>SPE is ancient reed-sedge humus: nothing added, alive with 811 microbial species. It upgrades the soil you already have.</p><p>👉 organicrev.com/pages/flash<br />Up to 3 per order. Samples excluded. Today only.</p><p><a href=\"/tags/indoorgardening\" rel=\"nofollow noopener\" target=\"_blank\" class=\"hashtag\">#indoorgardening</a> <a href=\"/tags/organicgardening\" rel=\"nofollow noopener\" target=\"_blank\" class=\"hashtag\">#organicgardening</a> <a href=\"/tags/houseplants\" rel=\"nofollow noopener\" target=\"_blank\" class=\"hashtag\">#houseplants</a> <a href=\"/tags/gardening\" rel=\"nofollow noopener\" target=\"_blank\" class=\"hashtag\">#gardening</a> <a href=\"/tags/soilhealth\" rel=\"nofollow noopener\" target=\"_blank\" class=\"hashtag\">#soilhealth</a></p>",
        "visibility": "public",
        "author": {
          "id": "5600103",
          "username": "OrganicREV",
          "display_name": "OrganicREV.com",
          "url": "https://gab.com/OrganicREV",
          "avatar": "https://m3.gab.com/accounts/avatars/005/600/103/original/0208da65bc2e0143.png",
          "is_verified": false
        },
        "replies_count": 0,
        "reblogs_count": 0,
        "favourites_count": 0,
        "quotes_count": 0,
        "reblog_of_id": null,
        "quote_of_id": null,
        "media_attachments": [
          {
            "id": "192914575",
            "type": "image",
            "url": "https://m3.gab.com/media_attachments/73/d8/61/73d861750fd925cfeae799e6ea6657f1.png",
            "preview_url": "https://m3.gab.com/media_attachments/73/d8/61/73d861750fd925cfeae799e6ea6657f1.png",
            "description": null
          }
        ],
        "reblog": null
      }
    }
  ]
};
