{
  const project = window.PORTFOLIO.projects.find(item => item.id === 'gongju-singwan-608');
  if (project) {
    project.image = 'images/P04_Gongju/main.webp';
    project.images = [
      project.image,
      'images/P04_Gongju/1.webp',
      'images/P04_Gongju/2.webp',
      'images/P04_Gongju/3.webp',
      'images/P04_Gongju/4.webp'
    ];
  }
}
