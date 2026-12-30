import { useEffect, useState } from 'react'

export interface Contributor {
  login: string
  contributions: number
}

// 本分支（richelsky 自用版）的贡献者：不再拉取上游仓库的 contributors
export const FIXED_CONTRIBUTORS: Contributor[] = [{ login: 'richelsky', contributions: 0 }]

let cached: { list: Contributor[]; at: number } | null = null

export const getContributors = async (_force = false): Promise<Contributor[]> => {
  const list = FIXED_CONTRIBUTORS.map((item) => ({ ...item }))
  cached = { list, at: Date.now() }
  return list
}

export const useContributors = () => {
  const [list, setList] = useState<Contributor[]>(cached?.list ?? FIXED_CONTRIBUTORS)

  useEffect(() => {
    let alive = true
    void getContributors().then((next) => {
      if (alive) setList(next)
    })
    return () => {
      alive = false
    }
  }, [])

  return list
}
