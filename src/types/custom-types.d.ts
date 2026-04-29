// src/types/custom-types.d.ts
import { SlateDescendant, SlateElement, SlateText } from '@wangeditor/editor'

declare module '@wangeditor/editor' {
  // 扩展 Text 节点（所有文本节点的基础类型）
  interface SlateText {
    text: string
    // 可扩展自定义属性，如：
    bold?: boolean
    italic?: boolean
    color?: string
  }

  // 扩展 Element 节点（所有块/行内元素的基础类型）
  interface SlateElement {
    type: string
    children: SlateDescendant[]
    // 可扩展自定义属性，如：
    id?: string
    className?: string
  }
}