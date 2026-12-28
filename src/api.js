import { del, get, post, put } from './request'
export default {
  // 混合列表
  mixlist: () => get('/mixlist'),
  // 专辑列表
  albums: () => get('/albums'),
  // 专辑详情
  album: params => get(`/album/${params.id}`),
  // 歌单详情
  playlist: params => get(`/playlist/${params.id}`),
  // 所有状态数据
  relations: () => get(`/relations`),
  // 专辑加入资料库
  addAlbumToLibrary: data => put('/library/album', data),
  removeAlbumFromLibrary: data => del('/library/album', data),
  // 曲目加入资料库
  addTrackToLibrary: data => put('/library/track', data),
  removeTrackFromLibrary: data => del('/library/track', data),
  // 创建歌单
  createPlaylist: data => post('/playlist/create', data),
  // 创建的所有歌单
  createdPlaylists: () => get('/playlist/create'),
  // 专辑加入歌单
  addAlbumToPlaylist: data => put('/playlist/album', data),
  // 歌单加入歌单
  addPlaylistToPlaylist: data => put('/playlist/playlist', data),
  // 曲目加入歌单
  addTrackToPlaylist: data => put('/playlist/track', data),
  // 收藏专辑
  favouriteAlbum: data => put('/favourite/album', data),
  unfavouriteAlbum: data => del('/favourite/album', data),
  // 收藏歌单
  favouritePlaylist: data => put('/favourite/playlist', data),
  unfavouritePlaylist: data => del('/favourite/playlist', data),
  // 收藏曲目
  favouriteTrack: data => put('/favourite/track', data),
  unfavouriteTrack: data => del('/favourite/track', data),
  // 收藏录音
  favouriteRecording: data => put('/favourite/recording', data),
  unfavouriteRecording: data =>
    del('/favourite/recording', data),
  // 收藏作品
  favouriteWork: data => put('/favourite/work', data),
  unfavouriteWork: data => del('/favourite/work', data),
  // 收藏作曲家
  favouriteComposer: data => put('/favourite/composer', data),
  unfavouriteComposer: data => del('/favourite/composer', data),
  // 收藏演奏者
  favouritePerformer: data => put('/favourite/performer', data),
  unfavouritePerformer: data =>
    del('/favourite/performer', data),
  // 作品详情
  work: params => get(`/work/${params.id}`),
  // 录音详情
  recording: params => get(`/recording/${params.id}`),
  // 作曲家详情
  composer: params => get(`/composer/${params.id}`),
  // 演奏者详情
  performer: params => get(`/performer/${params.id}`),
  // 资料库专辑
  libraryAlbums: () => get('/library/albums'),
  // 资料库曲目
  libraryTracks: () => get('/library/tracks'),
  // 收藏的专辑
  favouriteAlbums: () => get('/favourite/albums'),
  // 收藏的专辑
  favouriteTracks: () => get('/favourite/tracks'),
  // 收藏的歌单
  favouritePlaylists: () => get('/favourite/playlists'),
  // 收藏的演奏者
  favouritePerformers: () => get('/favourite/performers'),
  // 收藏的录音
  favouriteRecordings: () => get('/favourite/recordings'),
  // 收藏的作品
  favouriteWorks: () => get('/favourite/works'),
  // 收藏的作曲家
  favouriteComposers: () => get('/favourite/composers'),
  // 删除歌单
  deletePlaylist: data => del('/playlist/delete', data),
  // 编辑歌单
  editPlaylist: data => put('/playlist/edit', data),
  // 从歌单移除曲目
  removeTrackFromPlaylist: data => del('/playlist/track', data),
  // 搜索提示
  searchTips: params => get(`/searchTips?query=${params.query}`),
  // 搜索推荐词
  searchDiscover: () => get(`/searchDiscover`),
  // 搜索
  search: params => get(`/search?query=${params.query}`),
  // 作曲家
  composers: () => get(`/composers`),
  // 演奏者
  conductors: () => get(`/conductors`),
  orchestras: () => get(`/orchestras`),
  soloists: () => get(`/soloists`),
  ensembles: () => get(`/ensembles`),
  choirs: () => get(`/choirs`),
  // 乐器
  instruments: () => get(`/instruments`),
  instrument: params => get(`/instrument/${params.role}`),
  // 登录
  login: data => post(`/auth/login`, data),
  // 用户信息
  me: () => get(`/auth/me`),
  // 登出
  logout: () => post(`/auth/logout`),
}
