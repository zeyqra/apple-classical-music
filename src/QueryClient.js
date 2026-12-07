export class QueryClient {
  constructor() {
    // 初始化实例，貌似什么都不用做？
  }
  // cache 模型：
  // '["playlist",1]': {
  //   data: {...},
  //   error: null,
  //   status: 'idle',
  //   promise: null,
  //   invalidated: false,
  //   listeners: new Set() // 都有谁订阅了这个queryKey的query
  // }
  queryCache = new Map()
  // 获取queryCache中的data，无论是否存有此queryKey
  getQueryData(queryKey) {
    if (!this.hasKey(queryKey)) return null
    return this.queryCache.get(this.stringifyKey(queryKey)).data
  }
  // 设置queryCache中的data，无论是否存有此queryKey
  setQueryData({ queryKey, updater }) {
    const query = this.queryCache.get(this.stringifyKey(queryKey))
    this.queryCache.set(this.stringifyKey(queryKey), {
      ...query,
      data: updater(query?.data || null),
    })
    this.notify(queryKey)
  }
  // 无效化对应queryKey的缓存query
  invalidateQuery(queryKey) {
    if (!this.hasKey(queryKey)) return
    const query = this.queryCache.get(this.stringifyKey(queryKey))
    this.queryCache.set(this.stringifyKey(queryKey), { ...query, invalidated: true })
    this.notify(queryKey)
  }
  // useQuery调用此函数，存有此queryKey且未过期，则直接返回query对象，否则发请求、设置query，再返回
  async fetchQuery({ queryKey, queryFn }) {
    const hasKey = this.hasKey(queryKey)
    const query = this.queryCache.get(this.stringifyKey(queryKey))
    const { invalidated } = query || {}
    if (query && !invalidated) return

    let newQuery
    try {
      if (!hasKey) {
        newQuery = {
          data: null,
          error: null,
          status: 'fetch',
          promise: null, // 如何处理 ?
          invalidated: false,
          listeners: new Set(),
        }
      } else {
        newQuery = query
      }
      this.queryCache.set(this.stringifyKey(queryKey), newQuery)
      this.notify(queryKey)

      const result = await queryFn()

      this.queryCache.set(this.stringifyKey(queryKey), {
        ...newQuery,
        data: result,
        status: 'idle',
        promise: null, // 如何处理 ?
        invalidated: false,
      })
      this.notify(queryKey)
    } catch (error) {
      // if (error.name === 'AbortError') return
      this.queryCache.set(this.stringifyKey(queryKey), {
        ...newQuery,
        error,
        status: 'error',
        promise: null, // 如何处理 ?
      })
      this.notify(queryKey)
    } finally {
      // return this.queryCache.get(this.stringifyKey(queryKey))
    }
    // return this.queryCache.get(this.stringifyKey(queryKey))
  }
  // useSyncExternalStore实现的一部分，添加或者清理订阅者
  subscribe(queryKey, listener) {
    const query = this.queryCache.get(this.stringifyKey(queryKey))
    query.listeners.add(listener)

    return () => {
      query.listeners.delete(listener)
    }
  }
  // useSyncExternalStore实现的一部分，返回数据快照
  getSnapshot(queryKey) {
    return this.queryCache.get(this.stringifyKey(queryKey))
  }
  // 缓存变化，通知对应queryKey的订阅者执行更新
  notify(queryKey) {
    console.log('console: ', this.queryCache.get(this.stringifyKey(queryKey)).listeners)
    for (let listener of this.queryCache.get(this.stringifyKey(queryKey)).listeners) {
      listener()
    }
  }
  stringifyKey = queryKey => JSON.stringify(queryKey)
  hasKey = queryKey => this.queryCache.keys().includes(this.stringifyKey(queryKey))
}

export const queryClient = new QueryClient()
