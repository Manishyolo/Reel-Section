const users = [
  {
    username: "manish_dev",
    userImage: "https://images.pexels.com/photos/1270076/pexels-photo-1270076.jpeg",
    caption: "Working on a clean and modern frontend UI today.",
    video_src : "./video/3205919-hd_1080_1920_25fps.mp4",
    likeCount: 120,
    commentCount: 14
  },
  {
    username: "pixel_hero",
    userImage: "https://images.pexels.com/photos/2364580/pexels-photo-2364580.jpeg",
    caption: "Designing fresh layouts with better color harmony and structure.",
    likeCount: 240,
    video_src : "./video/3402899-uhd_2160_4096_25fps.mp4",
    commentCount: 32
  },
  {
    username: "motion_raj",
    userImage: "https://images.pexels.com/photos/3649765/pexels-photo-3649765.jpeg",
    caption: "Bringing ideas to life through smooth and dynamic animation work.",
    likeCount: 350,
        video_src : "./video/14778736_2160_3840_24fps.mp4",
    commentCount: 50
  },
  {
    username: "dev_sneha",
    userImage: "https://images.pexels.com/photos/12454034/pexels-photo-12454034.jpeg",
    caption: "Building scalable fullstack features while improving API performance today.",
    likeCount: 180,
     video_src : "./video/3917703-uhd_2160_4096_25fps.mp4",
    commentCount: 21
  },
  {
    username: "graphix_pro",
    userImage: "https://images.pexels.com/photos/2364593/pexels-photo-2364593.jpeg",
    caption: "Creating a new illustration with vibrant colors and bold shapes.",
    likeCount: 410,
     video_src : "./video/4962903-uhd_2160_4096_25fps.mp4",
    commentCount: 60
  },
  {
    username: "coder_ayush",
    userImage: "https://images.pexels.com/photos/10761393/pexels-photo-10761393.jpeg",
    caption: "Writing backend logic and testing secure authentication flows today.",
    likeCount: 130,
     video_src : "./video/14754170_2160_3840_30fps.mp4",
    commentCount: 18
  },
  {
    username: "shootframe",
    userImage: "https://images.pexels.com/photos/3435348/pexels-photo-3435348.jpeg",
    caption: "Captured a cinematic shot using natural lighting and deep shadows.",
    likeCount: 280,
    video_src : "./video/3205919-hd_1080_1920_25fps.mp4",
    commentCount: 40
  },
  {
    username: "ui_kritika",
    userImage: "https://images.pexels.com/photos/325865/pexels-photo-325865.jpeg",
    caption: "Creating user-friendly designs with clean shapes and consistent spacing.",
    likeCount: 150,
     video_src : "./video/3205919-hd_1080_1920_25fps.mp4",
    commentCount: 12
  },
  {
    username: "tech_arjun",
    userImage: "https://images.pexels.com/photos/19915569/pexels-photo-19915569.jpeg",
    caption: "Practicing complex JavaScript problems to strengthen logical thinking today.",
    likeCount: 95,
      video_src : "./video/3402899-uhd_2160_4096_25fps.mp4",
    commentCount: 8
  },
  {
    username: "vector_vishal",
    userImage: "https://images.pexels.com/photos/26150471/pexels-photo-26150471.jpeg",
    caption: "Designing a smooth and modern logo with elegant minimalistic curves.",
    likeCount: 320,
      video_src : "./video/14778736_2160_3840_24fps.mp4",
    commentCount: 44
  }
];

let reel;

users.forEach((user) => {
  reel += `   <div class="reel">
                 <video autoplay loop muted src=${user.video_src}></video>
                     
                  <div class="control-box">
                    <span><i class="ri-heart-line"></i>
                        <h4>${user.likeCount}</h4>
                    </span>
                    <span><i class="ri-chat-4-line"></i>
                      <h4>${user.commentCount}</h4>
                    </span>
                    <span><i class="ri-more-2-fill"></i>
                    
                    </span>
                  </div>
                 <div class="info-box">
                    <div class="user">
<img src=${user.userImage} alt="">
                   <h2>@${user.username}</h2>
                    </div>
                    <div class="tags">
                        <h3>${user.caption}</h3>
                       
                    </div>
                   
                 </div>
             </div>`;
});

document.querySelector(".reel-container").innerHTML = reel;