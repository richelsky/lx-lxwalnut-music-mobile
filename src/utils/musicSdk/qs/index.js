import musicSearch from './musicSearch'
import {
  getMusicUrl as getBuiltinMusicUrl,
  getLyric,
  getPic,
  getMusicDetailPageUrl,
} from './musicDetail'

const qs = {
  musicSearch,

  getMusicUrl(songInfo, type) {
    return getBuiltinMusicUrl(songInfo, type)
  },

  getLyric,
  getPic,
  getMusicDetailPageUrl,
}

export default qs
