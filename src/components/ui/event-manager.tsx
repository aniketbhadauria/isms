"use client"

import { useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Plus, Calendar, Clock, Grid3x3, List, Search, Filter, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export interface CalEvent {
  id: string
  title: string
  description?: string
  startTime: Date
  endTime: Date
  color: string
  category?: string
  tags?: string[]
}

const defaultColors = [
  { name: "Blue",   value: "blue",   bg: "bg-blue-500",   text: "text-blue-700" },
  { name: "Green",  value: "green",  bg: "bg-green-500",  text: "text-green-700" },
  { name: "Purple", value: "purple", bg: "bg-purple-500", text: "text-purple-700" },
  { name: "Orange", value: "orange", bg: "bg-orange-500", text: "text-orange-700" },
  { name: "Pink",   value: "pink",   bg: "bg-pink-500",   text: "text-pink-700" },
  { name: "Red",    value: "red",    bg: "bg-red-500",    text: "text-red-700" },
]

const CATS = ["Assignment", "Exam", "Reminder", "Personal"]
const TAGS = ["Important", "Urgent", "Study", "Personal", "Group", "Revision"]

function getColorClasses(val: string) {
  return defaultColors.find(c => c.value === val) ?? defaultColors[0]
}

/* ── tiny EventCard ── */
function EventCard({ event, onClick, onDragStart, onDragEnd }: {
  event: CalEvent; onClick: () => void
  onDragStart: () => void; onDragEnd: () => void
}) {
  const col = getColorClasses(event.color)
  return (
    <div draggable onDragStart={onDragStart} onDragEnd={onDragEnd} onClick={onClick}
      className={cn("cursor-pointer rounded px-1.5 py-0.5 text-xs font-medium text-white truncate hover:opacity-80 transition-opacity", col.bg)}>
      {event.title}
    </div>
  )
}

/* ── Month View ── */
function MonthView({ currentDate, events, onEventClick, onDrop, onDragStart, onDragEnd }: {
  currentDate: Date; events: CalEvent[]
  onEventClick: (e: CalEvent) => void
  onDrop: (d: Date) => void
  onDragStart: (e: CalEvent) => void
  onDragEnd: () => void
}) {
  const first = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const start = new Date(first); start.setDate(start.getDate() - start.getDay())
  const days: Date[] = []
  const cur = new Date(start)
  for (let i = 0; i < 42; i++) { days.push(new Date(cur)); cur.setDate(cur.getDate() + 1) }
  const getDay = (d: Date) => events.filter(e => {
    const ed = new Date(e.startTime)
    return ed.getDate()===d.getDate()&&ed.getMonth()===d.getMonth()&&ed.getFullYear()===d.getFullYear()
  })
  const today = new Date().toDateString()
  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-7 border-b">
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
          <div key={d} className="border-r p-1 text-center text-[10px] font-medium last:border-r-0">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day,i)=>{
          const de=getDay(day); const isCur=day.getMonth()===currentDate.getMonth()
          return (
            <div key={i} onDragOver={e=>e.preventDefault()} onDrop={()=>onDrop(day)}
              className={cn("min-h-14 border-b border-r p-0.5 last:border-r-0 hover:bg-accent/40 transition-colors",!isCur&&"bg-muted/30")}>
              <div className={cn("mb-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px]",
                day.toDateString()===today&&"bg-primary text-primary-foreground font-bold")}>
                {day.getDate()}
              </div>
              <div className="space-y-0.5">
                {de.slice(0,3).map(e=><EventCard key={e.id} event={e} onClick={()=>onEventClick(e)} onDragStart={()=>onDragStart(e)} onDragEnd={onDragEnd}/>)}
                {de.length>3&&<div className="text-[10px] text-muted-foreground">+{de.length-3}</div>}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

/* ── List View ── */
function ListView({ events, onEventClick }: { events: CalEvent[]; onEventClick: (e:CalEvent)=>void }) {
  const sorted = [...events].sort((a,b)=>a.startTime.getTime()-b.startTime.getTime())
  const grouped = sorted.reduce((acc,e)=>{
    const k=e.startTime.toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})
    if(!acc[k]) acc[k]=[]
    acc[k].push(e); return acc
  },{} as Record<string,CalEvent[]>)
  return (
    <Card className="p-4 space-y-6">
      {Object.entries(grouped).map(([date,evts])=>(
        <div key={date} className="space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground">{date}</h3>
          {evts.map(e=>{
            const col=getColorClasses(e.color)
            return (
              <div key={e.id} onClick={()=>onEventClick(e)} className="cursor-pointer rounded-lg border bg-card p-3 hover:shadow-md hover:scale-[1.005] transition-all">
                <div className="flex items-start gap-3">
                  <div className={cn("mt-1 h-3 w-3 rounded-full flex-shrink-0",col.bg)}/>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{e.title}</p>
                    {e.description&&<p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{e.description}</p>}
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3"/>
                      {e.startTime.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})} – {e.endTime.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {e.category&&<Badge variant="secondary" className="text-[10px] h-4">{e.category}</Badge>}
                      {e.tags?.map(t=><Badge key={t} variant="outline" className="text-[10px] h-4">{t}</Badge>)}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ))}
      {sorted.length===0&&<p className="py-8 text-center text-sm text-muted-foreground">No events found</p>}
    </Card>
  )
}

/* ── Week View ── */
function WeekView({ currentDate, events, onEventClick, onDrop, onDragStart, onDragEnd }: {
  currentDate: Date; events: CalEvent[]
  onEventClick:(e:CalEvent)=>void; onDrop:(d:Date,h:number)=>void
  onDragStart:(e:CalEvent)=>void; onDragEnd:()=>void
}) {
  const start=new Date(currentDate); start.setDate(currentDate.getDate()-currentDate.getDay())
  const week=Array.from({length:7},(_,i)=>{ const d=new Date(start); d.setDate(start.getDate()+i); return d })
  const hours=Array.from({length:24},(_,i)=>i)
  const getDE=(d:Date,h:number)=>events.filter(e=>{
    const ed=new Date(e.startTime)
    return ed.getDate()===d.getDate()&&ed.getMonth()===d.getMonth()&&ed.getHours()===h
  })
  return (
    <Card className="overflow-auto">
      <div className="grid grid-cols-8 border-b">
        <div className="border-r p-2 text-xs font-medium text-center">Time</div>
        {week.map(d=>(
          <div key={d.toISOString()} className="border-r p-2 text-center text-xs font-medium last:border-r-0">
            <div>{d.toLocaleDateString("en-US",{weekday:"short"})}</div>
            <div className="text-muted-foreground">{d.getDate()}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-8">
        {hours.map(h=>(
          <>
            <div key={`t${h}`} className="border-b border-r p-1 text-[10px] text-muted-foreground">{String(h).padStart(2,"0")}:00</div>
            {week.map(d=>(
              <div key={`${d.toISOString()}-${h}`} onDragOver={e=>e.preventDefault()} onDrop={()=>onDrop(d,h)}
                className="min-h-12 border-b border-r p-0.5 hover:bg-accent/40 last:border-r-0 space-y-0.5">
                {getDE(d,h).map(e=><EventCard key={e.id} event={e} onClick={()=>onEventClick(e)} onDragStart={()=>onDragStart(e)} onDragEnd={onDragEnd}/>)}
              </div>
            ))}
          </>
        ))}
      </div>
    </Card>
  )
}

/* ── Main EventManager ── */
export function EventManager({ events: init=[], className }: { events?: CalEvent[]; className?: string }) {
  const [events, setEvents] = useState<CalEvent[]>(init)
  const [date, setDate] = useState(new Date())
  const [view, setView] = useState<"month"|"week"|"list">("month")
  const [selected, setSelected] = useState<CalEvent|null>(null)
  const [open, setOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [dragged, setDragged] = useState<CalEvent|null>(null)
  const [draft, setDraft] = useState<Partial<CalEvent>>({ title:"", description:"", color:"blue", category:CATS[0], tags:[] })
  const [search, setSearch] = useState("")
  const [filterColors, setFilterColors] = useState<string[]>([])
  const [filterTags, setFilterTags] = useState<string[]>([])

  const filtered = useMemo(()=>events.filter(e=>{
    if(search){ const q=search.toLowerCase(); if(!e.title.toLowerCase().includes(q)&&!e.description?.toLowerCase().includes(q)) return false }
    if(filterColors.length&&!filterColors.includes(e.color)) return false
    if(filterTags.length&&!e.tags?.some(t=>filterTags.includes(t))) return false
    return true
  }),[events,search,filterColors,filterTags])

  const navigate=(dir:"prev"|"next")=>setDate(prev=>{
    const d=new Date(prev)
    if(view==="month") d.setMonth(prev.getMonth()+(dir==="next"?1:-1))
    else d.setDate(prev.getDate()+(dir==="next"?7:-7))
    return d
  })

  const createEvent=()=>{
    if(!draft.title||!draft.startTime||!draft.endTime) return
    const e:CalEvent={ id:Math.random().toString(36).slice(2,9), title:draft.title!, description:draft.description,
      startTime:draft.startTime!, endTime:draft.endTime!, color:draft.color||"blue", category:draft.category, tags:draft.tags||[] }
    setEvents(p=>[...p,e]); setOpen(false); setCreating(false)
    setDraft({title:"",description:"",color:"blue",category:CATS[0],tags:[]})
  }

  const updateEvent=()=>{
    if(!selected) return
    setEvents(p=>p.map(e=>e.id===selected.id?selected:e)); setOpen(false); setSelected(null)
  }

  const deleteEvent=(id:string)=>{ setEvents(p=>p.filter(e=>e.id!==id)); setOpen(false); setSelected(null) }

  const drop=(d:Date,h?:number)=>{
    if(!dragged) return
    const dur=dragged.endTime.getTime()-dragged.startTime.getTime()
    const ns=new Date(d); if(h!==undefined) ns.setHours(h,0,0,0)
    const ne=new Date(ns.getTime()+dur)
    setEvents(p=>p.map(e=>e.id===dragged.id?{...e,startTime:ns,endTime:ne}:e)); setDragged(null)
  }

  const hasFilters = filterColors.length>0||filterTags.length>0

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Top bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">
            {view==="month"&&date.toLocaleDateString("en-US",{month:"long",year:"numeric"})}
            {view==="week"&&`Week of ${date.toLocaleDateString("en-US",{month:"short",day:"numeric"})}`}
            {view==="list"&&"All Events"}
          </h2>
          {view!=="list"&&<>
            <Button variant="outline" size="icon" className="h-7 w-7" onClick={()=>navigate("prev")}><ChevronLeft className="h-4 w-4"/></Button>
            <Button variant="outline" size="sm" className="h-7" onClick={()=>setDate(new Date())}>Today</Button>
            <Button variant="outline" size="icon" className="h-7 w-7" onClick={()=>navigate("next")}><ChevronRight className="h-4 w-4"/></Button>
          </>}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border bg-background p-1">
            {(["month","week","list"] as const).map(v=>(
              <Button key={v} variant={view===v?"secondary":"ghost"} size="sm" className="h-7 capitalize" onClick={()=>setView(v)}>
                {v==="month"&&<Calendar className="h-4 w-4 mr-1"/>}
                {v==="week"&&<Grid3x3 className="h-4 w-4 mr-1"/>}
                {v==="list"&&<List className="h-4 w-4 mr-1"/>}
                {v.charAt(0).toUpperCase()+v.slice(1)}
              </Button>
            ))}
          </div>
          <Button onClick={()=>{setCreating(true);setOpen(true)}} size="sm"><Plus className="h-4 w-4 mr-1"/>New</Button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
          <Input placeholder="Search events…" value={search} onChange={e=>setSearch(e.target.value)} className="pl-9"/>
          {search&&<Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={()=>setSearch("")}><X className="h-4 w-4"/></Button>}
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                <Filter className="h-4 w-4"/>Colors{filterColors.length>0&&<Badge variant="secondary" className="h-4 px-1 ml-1">{filterColors.length}</Badge>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel>Color</DropdownMenuLabel><DropdownMenuSeparator/>
              {defaultColors.map(c=>(
                <DropdownMenuCheckboxItem key={c.value} checked={filterColors.includes(c.value)}
                  onCheckedChange={ch=>setFilterColors(p=>ch?[...p,c.value]:p.filter(x=>x!==c.value))}>
                  <div className="flex items-center gap-2"><div className={cn("h-3 w-3 rounded",c.bg)}/>{c.name}</div>
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                <Filter className="h-4 w-4"/>Tags{filterTags.length>0&&<Badge variant="secondary" className="h-4 px-1 ml-1">{filterTags.length}</Badge>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel>Tag</DropdownMenuLabel><DropdownMenuSeparator/>
              {TAGS.map(t=>(
                <DropdownMenuCheckboxItem key={t} checked={filterTags.includes(t)}
                  onCheckedChange={ch=>setFilterTags(p=>ch?[...p,t]:p.filter(x=>x!==t))}>
                  {t}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {hasFilters&&<Button variant="ghost" size="sm" onClick={()=>{setFilterColors([]);setFilterTags([])}}><X className="h-4 w-4 mr-1"/>Clear</Button>}
        </div>
      </div>

      {/* Views */}
      {view==="month"&&<MonthView currentDate={date} events={filtered} onEventClick={e=>{setSelected(e);setOpen(true)}} onDrop={drop} onDragStart={setDragged} onDragEnd={()=>setDragged(null)}/>}
      {view==="week"&&<WeekView currentDate={date} events={filtered} onEventClick={e=>{setSelected(e);setOpen(true)}} onDrop={(d,h)=>drop(d,h)} onDragStart={setDragged} onDragEnd={()=>setDragged(null)}/>}
      {view==="list"&&<ListView events={filtered} onEventClick={e=>{setSelected(e);setOpen(true)}}/>}

      {/* Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{creating?"New Event":"Event Details"}</DialogTitle>
            <DialogDescription>{creating?"Add to calendar":"View or edit this event"}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label>Title</Label>
              <Input placeholder="Event title" value={creating?draft.title:selected?.title??""} onChange={e=>creating?setDraft(p=>({...p,title:e.target.value})):setSelected(p=>p?{...p,title:e.target.value}:null)}/>
            </div>
            <div className="space-y-1">
              <Label>Description</Label>
              <Textarea rows={2} placeholder="Optional description" value={creating?draft.description:selected?.description??""} onChange={e=>creating?setDraft(p=>({...p,description:e.target.value})):setSelected(p=>p?{...p,description:e.target.value}:null)}/>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Start</Label>
                <Input type="datetime-local" value={creating?draft.startTime?new Date(draft.startTime.getTime()-draft.startTime.getTimezoneOffset()*60000).toISOString().slice(0,16):"":selected?.startTime?new Date(selected.startTime.getTime()-selected.startTime.getTimezoneOffset()*60000).toISOString().slice(0,16):""}
                  onChange={e=>{const d=new Date(e.target.value);creating?setDraft(p=>({...p,startTime:d})):setSelected(p=>p?{...p,startTime:d}:null)}}/>
              </div>
              <div className="space-y-1">
                <Label>End</Label>
                <Input type="datetime-local" value={creating?draft.endTime?new Date(draft.endTime.getTime()-draft.endTime.getTimezoneOffset()*60000).toISOString().slice(0,16):"":selected?.endTime?new Date(selected.endTime.getTime()-selected.endTime.getTimezoneOffset()*60000).toISOString().slice(0,16):""}
                  onChange={e=>{const d=new Date(e.target.value);creating?setDraft(p=>({...p,endTime:d})):setSelected(p=>p?{...p,endTime:d}:null)}}/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Category</Label>
                <Select value={creating?draft.category:selected?.category} onValueChange={v=>creating?setDraft(p=>({...p,category:v})):setSelected(p=>p?{...p,category:v}:null)}>
                  <SelectTrigger><SelectValue/></SelectTrigger>
                  <SelectContent>{CATS.map(c=><SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Color</Label>
                <Select value={creating?draft.color:selected?.color} onValueChange={v=>creating?setDraft(p=>({...p,color:v})):setSelected(p=>p?{...p,color:v}:null)}>
                  <SelectTrigger><SelectValue/></SelectTrigger>
                  <SelectContent>{defaultColors.map(c=><SelectItem key={c.value} value={c.value}><div className="flex items-center gap-2"><div className={cn("h-4 w-4 rounded",c.bg)}/>{c.name}</div></SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-1">
                {TAGS.map(t=>{
                  const has=creating?draft.tags?.includes(t):selected?.tags?.includes(t)
                  return <Badge key={t} variant={has?"default":"outline"} className="cursor-pointer" onClick={()=>{
                    const toggle=(prev:string[])=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]
                    creating?setDraft(p=>({...p,tags:toggle(p.tags??[])})):setSelected(p=>p?{...p,tags:toggle(p.tags??[])}:null)
                  }}>{t}</Badge>
                })}
              </div>
            </div>
          </div>
          <DialogFooter>
            {!creating&&<Button variant="destructive" onClick={()=>selected&&deleteEvent(selected.id)}>Delete</Button>}
            <Button variant="outline" onClick={()=>{setOpen(false);setCreating(false);setSelected(null)}}>Cancel</Button>
            <Button onClick={creating?createEvent:updateEvent}>{creating?"Create":"Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
