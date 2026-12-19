warning: in the working copy of '.gitignore', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/.gitignore b/.gitignore[m
[1mindex 37d7e73..0cbc6e9 100644[m
[1m--- a/.gitignore[m
[1m+++ b/.gitignore[m
[36m@@ -1,2 +1,16 @@[m
 node_modules[m
 .env[m
[32m+[m
[32m+[m[32m# Environment variables and secrets[m
[32m+[m[32m.env[m
[32m+[m[32m.env.*[m
[32m+[m[32m!.env.example[m
[32m+[m
[32m+[m[32m# Dependencies[m
[32m+[m[32mnode_modules/[m
[32m+[m
[32m+[m[32m# Build output[m
[32m+[m[32mdist/[m
[32m+[m
[32m+[m[32m# Debug logs[m
[32m+[m[32mnpm-debug.log*[m
[1mdiff --git a/client/src/pages/Tickets.jsx b/client/src/pages/Tickets.jsx[m
[1mindex 9bd22ac..b5920ac 100644[m
[1m--- a/client/src/pages/Tickets.jsx[m
[1m+++ b/client/src/pages/Tickets.jsx[m
[36m@@ -28,7 +28,7 @@[m [mexport default function Tickets() {[m
 [m
   useEffect(() => {[m
     let active = true[m
[31m-    getTickets(token, statusFilter)[m
[32m+[m[32m    getTickets(token)[m
       .then((result) => {[m
         if (!active) return[m
         setTickets(result)[m
[36m@@ -46,7 +46,11 @@[m [mexport default function Tickets() {[m
         if (active) setLoading(false)[m
       })[m
     return () => { active = false }[m
[31m-  }, [token, statusFilter, refreshKey, logout])[m
[32m+[m[32m  }, [token, refreshKey, logout])[m
[32m+[m
[32m+[m[32m  const visibleTickets = statusFilter[m
[32m+[m[32m    ? tickets.filter((ticket) => ticket.status === statusFilter)[m
[32m+[m[32m    : tickets[m
 [m
   function retryLoading() {[m
     setError('')[m
[36m@@ -57,7 +61,6 @@[m [mexport default function Tickets() {[m
   function changeStatusFilter(event) {[m
     setStatusFilter(event.target.value)[m
     setError('')[m
[31m-    setLoading(true)[m
   }[m
 [m
   async function handleStatusChange(ticket, status) {[m
[36m@@ -119,7 +122,7 @@[m [mexport default function Tickets() {[m
           {notice && <div className="alert alert-success panel-alert" role="status">{notice}</div>}[m
           {loading ? ([m
             <div className="state-box"><span className="spinner" /> Loading tickets…</div>[m
[31m-          ) : !error && tickets.length === 0 ? ([m
[32m+[m[32m          ) : !error && visibleTickets.length === 0 ? ([m
             <div className="state-box empty-state">[m
               <span className="empty-icon">▤</span>[m
               <strong>No tickets to show</strong>[m
[36m@@ -128,7 +131,7 @@[m [mexport default function Tickets() {[m
             </div>[m
           ) : ([m
             <div className="ticket-list">[m
[31m-              {tickets.map((ticket) => ([m
[32m+[m[32m              {visibleTickets.map((ticket) => ([m
                 <article className="ticket-card" key={ticket._id}>[m
                   <div className="ticket-main">[m
                     <div className="ticket-title-row">[m
