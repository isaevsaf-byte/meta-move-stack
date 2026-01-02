'use client'

import React, { useCallback, useRef } from 'react'
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  MarkerType,
  ReactFlowProvider,
  useReactFlow,
} from 'reactflow'
import { toPng } from 'html-to-image'
import 'reactflow/dist/style.css'

const initialNodes: Node[] = [
  {
    id: 'orchestrator',
    type: 'default',
    position: { x: 400, y: 250 },
    data: {
      label: (
        <div style={{ textAlign: 'center', padding: '8px' }}>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: 700, 
            marginBottom: '6px',
            letterSpacing: '0.5px',
            color: '#00ff88',
            fontFamily: 'monospace',
          }}>
            ORCHESTRATOR
          </div>
          <div style={{ 
            fontSize: '11px', 
            color: '#666', 
            fontWeight: 500,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}>
            Me + Cursor
          </div>
        </div>
      ),
    },
    style: {
      background: '#0f0f0f',
      border: '3px solid #00ff88',
      borderRadius: '0px',
      color: '#e0e0e0',
      width: 220,
      height: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px rgba(0, 255, 136, 0.1), 0 0 30px rgba(0, 255, 136, 0.15)',
    },
  },
  {
    id: 'nextjs',
    type: 'default',
    position: { x: 400, y: 450 },
    data: {
      label: (
        <div style={{ textAlign: 'center', padding: '8px' }}>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: 700, 
            marginBottom: '6px',
            letterSpacing: '0.5px',
            color: '#0070f3',
            fontFamily: 'monospace',
          }}>
            NEXT.JS
          </div>
          <div style={{ 
            fontSize: '11px', 
            color: '#666', 
            fontWeight: 500,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}>
            App
          </div>
        </div>
      ),
    },
    style: {
      background: '#0f0f0f',
      border: '3px solid #0070f3',
      borderRadius: '0px',
      color: '#e0e0e0',
      width: 220,
      height: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px rgba(0, 112, 243, 0.1), 0 0 30px rgba(0, 112, 243, 0.15)',
    },
  },
  {
    id: 'supabase',
    type: 'default',
    position: { x: 120, y: 250 },
    data: {
      label: (
        <div style={{ textAlign: 'center', padding: '8px' }}>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: 700, 
            marginBottom: '6px',
            letterSpacing: '0.5px',
            color: '#3ecf8e',
            fontFamily: 'monospace',
          }}>
            SUPABASE
          </div>
          <div style={{ 
            fontSize: '11px', 
            color: '#666', 
            fontWeight: 500,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}>
            Memory
          </div>
        </div>
      ),
    },
    style: {
      background: '#0f0f0f',
      border: '3px solid #3ecf8e',
      borderRadius: '0px',
      color: '#e0e0e0',
      width: 220,
      height: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px rgba(62, 207, 142, 0.1), 0 0 30px rgba(62, 207, 142, 0.15)',
    },
  },
  {
    id: 'vercel',
    type: 'default',
    position: { x: 680, y: 250 },
    data: {
      label: (
        <div style={{ textAlign: 'center', padding: '8px' }}>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: 700, 
            marginBottom: '6px',
            letterSpacing: '0.5px',
            color: '#ffffff',
            fontFamily: 'monospace',
          }}>
            VERCEL
          </div>
          <div style={{ 
            fontSize: '11px', 
            color: '#666', 
            fontWeight: 500,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}>
            Deploy
          </div>
        </div>
      ),
    },
    style: {
      background: '#0f0f0f',
      border: '3px solid #ffffff',
      borderRadius: '0px',
      color: '#e0e0e0',
      width: 220,
      height: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.1), 0 0 30px rgba(255, 255, 255, 0.1)',
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: 'orchestrator-nextjs',
    source: 'orchestrator',
    target: 'nextjs',
    type: 'straight',
    animated: false,
    style: { stroke: '#00ff88', strokeWidth: 3 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#00ff88',
      width: 20,
      height: 20,
    },
  },
  {
    id: 'orchestrator-supabase',
    source: 'orchestrator',
    target: 'supabase',
    type: 'straight',
    animated: false,
    style: { stroke: '#3ecf8e', strokeWidth: 3 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#3ecf8e',
      width: 20,
      height: 20,
    },
  },
  {
    id: 'orchestrator-vercel',
    source: 'orchestrator',
    target: 'vercel',
    type: 'straight',
    animated: false,
    style: { stroke: '#ffffff', strokeWidth: 3 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#ffffff',
      width: 20,
      height: 20,
    },
  },
  {
    id: 'nextjs-vercel',
    source: 'nextjs',
    target: 'vercel',
    type: 'straight',
    animated: false,
    style: { stroke: '#0070f3', strokeWidth: 3 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#0070f3',
      width: 20,
      height: 20,
    },
  },
  {
    id: 'nextjs-supabase',
    source: 'nextjs',
    target: 'supabase',
    type: 'straight',
    animated: false,
    style: { stroke: '#3ecf8e', strokeWidth: 3 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#3ecf8e',
      width: 20,
      height: 20,
    },
  },
]

const nodeTypes = {}

function StackDiagramInner() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const { getViewport, getNodesBounds } = useReactFlow()

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const downloadImage = useCallback(async () => {
    if (!reactFlowWrapper.current) return

    try {
      // Find the ReactFlow viewport element
      const reactFlowViewport = reactFlowWrapper.current.querySelector('.react-flow__viewport') as HTMLElement
      if (!reactFlowViewport) {
        console.error('ReactFlow viewport not found')
        return
      }

      // Temporarily hide controls and minimap
      const controls = reactFlowWrapper.current.querySelector('.react-flow__controls') as HTMLElement
      const minimap = reactFlowWrapper.current.querySelector('.react-flow__minimap') as HTMLElement
      const originalControlsDisplay = controls?.style.display
      const originalMinimapDisplay = minimap?.style.display
      
      if (controls) controls.style.display = 'none'
      if (minimap) minimap.style.display = 'none'

      const bounds = reactFlowWrapper.current.getBoundingClientRect()

      const dataUrl = await toPng(reactFlowViewport, {
        backgroundColor: '#0a0a0a',
        width: bounds.width,
        height: bounds.height,
        pixelRatio: 2,
      })

      // Restore controls and minimap
      if (controls) controls.style.display = originalControlsDisplay || ''
      if (minimap) minimap.style.display = originalMinimapDisplay || ''

      const link = document.createElement('a')
      link.download = 'stack-architecture-2026.png'
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error('Error downloading image:', error)
      alert('Failed to download image. Please try again.')
    }
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0a0a', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 30,
          zIndex: 10,
          color: '#888',
          fontSize: '14px',
          fontWeight: 700,
          letterSpacing: '3px',
          fontFamily: 'monospace',
          textTransform: 'uppercase',
          border: '2px solid #333',
          padding: '12px 24px',
          background: '#0f0f0f',
        }}
      >
        Stack Architecture 2026
      </div>
      <button
        onClick={downloadImage}
        style={{
          position: 'absolute',
          top: 30,
          right: 30,
          zIndex: 10,
          background: '#0f0f0f',
          border: '2px solid #00ff88',
          color: '#00ff88',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '1px',
          fontFamily: 'monospace',
          textTransform: 'uppercase',
          padding: '12px 24px',
          cursor: 'pointer',
          transition: 'all 0.2s',
          boxShadow: '0 0 20px rgba(0, 255, 136, 0.1)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#00ff88'
          e.currentTarget.style.color = '#0a0a0a'
          e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.3)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#0f0f0f'
          e.currentTarget.style.color = '#00ff88'
          e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.1)'
        }}
      >
        Download as Image
      </button>
      <div ref={reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.5}
          maxZoom={1.5}
          style={{ background: '#0a0a0a' }}
        >
          <Background 
            color="#1a1a1a" 
            gap={30} 
            size={2}
            lineWidth={1}
            variant="dots"
          />
          <Controls
            style={{
              background: '#0f0f0f',
              border: '2px solid #333',
              borderRadius: '0px',
            }}
            showInteractive={false}
          />
          <MiniMap
            style={{
              background: '#0f0f0f',
              border: '2px solid #333',
              borderRadius: '0px',
            }}
            nodeColor={(node) => {
              if (node.id === 'orchestrator') return '#00ff88'
              if (node.id === 'nextjs') return '#0070f3'
              if (node.id === 'supabase') return '#3ecf8e'
              if (node.id === 'vercel') return '#ffffff'
              return '#333'
            }}
            maskColor="rgba(0, 0, 0, 0.8)"
          />
        </ReactFlow>
      </div>
    </div>
  )
}

export default function StackDiagram() {
  return (
    <ReactFlowProvider>
      <StackDiagramInner />
    </ReactFlowProvider>
  )
}

