import type {Mesh} from './engine'

/** Data shared by the renderer and the procedural campus generator. */
export type Camera = '3D view'|'Top view'|'Road view'
export type Layers = {trees:boolean;boundary:boolean;labels:boolean;building:boolean;vehicles:boolean}
export const woodland:Layers={trees:true,boundary:false,building:false,vehicles:false,labels:false}
export const developed:Layers={trees:true,boundary:true,building:true,vehicles:true,labels:true}
export type Part = {
 parcel?: number
 mesh: Mesh
 visible: boolean
 // Reveal a prefix of the existing index buffer without rebuilding the mesh.
 drawCount?: number
 offset: [number,number,number]
 scale: [number,number,number]
 yaw: number
}
