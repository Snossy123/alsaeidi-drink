# Graph Report - alsaeidi-drink  (2026-12-19)

## Corpus Check
- 138 files · ~44,442 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 3, .css 2, .example 1)

## Summary
- 866 nodes · 2628 edges · 56 communities (32 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `50040b48`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SalesInterface.tsx
- Button
- sidebar.tsx
- SalesInvoices.tsx
- invoicePrinter.ts
- react
- cn
- lucide-react
- dependencies
- devDependencies
- hooks/use-toast.ts
- package.json
- utils.ts
- compilerOptions
- components.json
- compilerOptions
- compilerOptions
- class-variance-authority
- carousel.tsx
- alert-dialog.tsx
- form.tsx
- chart.tsx
- command.tsx
- pagination.tsx
- dropdown-menu.tsx
- scripts
- vite.config.ts
- breadcrumb.tsx
- drawer.tsx
- navigation-menu.tsx
- sonner.tsx
- accordion.tsx
- @radix-ui/react-aspect-ratio
- @radix-ui/react-collapsible
- README.md
- scroll-area.tsx
- @radix-ui/react-accordion
- @radix-ui/react-alert-dialog
- @radix-ui/react-avatar
- @radix-ui/react-dropdown-menu
- @radix-ui/react-hover-card
- @radix-ui/react-menubar
- @radix-ui/react-navigation-menu
- @radix-ui/react-popover
- @radix-ui/react-select
- @radix-ui/react-slider
- @radix-ui/react-slot
- @radix-ui/react-switch
- @radix-ui/react-tabs
- @radix-ui/react-toast
- @radix-ui/react-toggle-group
- react-resizable-panels
- recharts
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `cn()` - 250 edges
2. `react` - 84 edges
3. `Button` - 68 edges
4. `lucide-react` - 56 edges
5. `Input` - 44 edges
6. `useToast()` - 42 edges
7. `Label` - 40 edges
8. `DialogContent` - 35 edges
9. `DialogHeader()` - 32 edges
10. `DialogTitle` - 32 edges

## Surprising Connections (you probably didn't know these)
- `AccordionItem` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionTrigger` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionContent` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AlertDialogHeader()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (56 total, 24 thin omitted)

### Community 0 - "SalesInterface.tsx"
Cohesion: 0.05
Nodes (72): react-router-dom, App(), queryClient, OfflineBanner(), ProtectedRoute(), PayInvoiceDialogProps, invoiceBelongsToEmployee(), isEditableUnpaid() (+64 more)

### Community 1 - "Button"
Cohesion: 0.11
Nodes (59): CategoryManagement(), CategoryManagementProps, COLORS, Customer, Customers(), emptyForm, Employee, Employees() (+51 more)

### Community 2 - "sidebar.tsx"
Cohesion: 0.06
Nodes (53): @radix-ui/react-separator@^1.1.0, @radix-ui/react-separator, BarcodeScanner(), BarcodeScannerProps, PosNavSheet(), PosNavSheetProps, SystemLogo(), Separator (+45 more)

### Community 3 - "SalesInvoices.tsx"
Cohesion: 0.09
Nodes (45): ProductPagination(), AddPurchaseInvoiceFormProps, PurchaseInvoiceCard(), PurchaseInvoiceCardProps, PurchaseInvoiceDetails(), PurchaseInvoiceDetailsProps, PurchaseInvoiceHeader(), PurchaseInvoiceHeaderProps (+37 more)

### Community 4 - "invoicePrinter.ts"
Cohesion: 0.07
Nodes (39): CheckoutDialogProps, CloseShiftDialogProps, ShiftBannerProps, SystemLogoProps, APP_NAME, APP_TAGLINE, DEV_COMPANY, DEV_COMPANY_SHORT (+31 more)

### Community 5 - "react"
Cohesion: 0.09
Nodes (36): react, CategoriesSidebar(), CategoryButton(), CartSection(), CartSectionProps, getLineKey(), PaginationFooter(), Product (+28 more)

### Community 6 - "cn"
Cohesion: 0.10
Nodes (32): Avatar, AvatarFallback, AvatarImage, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem (+24 more)

### Community 7 - "lucide-react"
Cohesion: 0.14
Nodes (22): lucide-react, ProductCard(), ProductCardProps, ProductDialog(), ProductDialogProps, ProductFilters(), ProductFiltersProps, ProductPaginationProps (+14 more)

### Community 8 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, date-fns@^3.6.0, embla-carousel-react@^8.3.0, input-otp@^1.2.4, lucide-react@^0.462.0, @radix-ui/react-checkbox@^1.1.1, @radix-ui/react-context-menu@^2.2.1, @radix-ui/react-dialog@^1.1.2 (+24 more)

### Community 9 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.20, eslint@^9.9.0, @eslint/js@^9.9.0, eslint-plugin-react-hooks@^5.1.0-rc.0, eslint-plugin-react-refresh@^0.4.9, globals@^15.9.0, postcss@^8.4.47 (+21 more)

### Community 10 - "hooks/use-toast.ts"
Cohesion: 0.12
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 11 - "package.json"
Cohesion: 0.09
Nodes (22): clsx@^2.1.1, cmdk@^1.0.0, @hookform/resolvers@^3.9.0, @radix-ui/react-radio-group@^1.2.0, @radix-ui/react-scroll-area@^1.1.0, @radix-ui/react-toggle@^1.1.0, react-dom@^18.3.1, react-swipeable@^7.0.2 (+14 more)

### Community 12 - "utils.ts"
Cohesion: 0.09
Nodes (13): tailwind-merge@^2.5.2, tailwind-merge, Checkbox, HoverCardContent, PopoverContent, Progress, RadioGroup, RadioGroupItem (+5 more)

### Community 13 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleDetection (+12 more)

### Community 14 - "components.json"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 15 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 16 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, allowJs, baseUrl, jsx, lib, noImplicitAny, noUnusedLocals, noUnusedParameters (+6 more)

### Community 17 - "class-variance-authority"
Cohesion: 0.20
Nodes (11): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, ToggleGroup, ToggleGroupContext (+3 more)

### Community 18 - "carousel.tsx"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

### Community 19 - "alert-dialog.tsx"
Cohesion: 0.21
Nodes (11): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+3 more)

### Community 20 - "form.tsx"
Cohesion: 0.23
Nodes (10): FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext, FormItemContextValue, FormLabel (+2 more)

### Community 21 - "chart.tsx"
Cohesion: 0.27
Nodes (10): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 22 - "command.tsx"
Cohesion: 0.20
Nodes (10): Command, CommandDialog(), CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList (+2 more)

### Community 23 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 24 - "dropdown-menu.tsx"
Cohesion: 0.20
Nodes (9): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+1 more)

### Community 25 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, build:sensu, deploy:hostinger, deploy:sensu, dev, lint (+1 more)

### Community 26 - "vite.config.ts"
Cohesion: 0.25
Nodes (6): lovable-tagger@^1.1.7, vite@^5.4.1, @vitejs/plugin-react-swc@^3.5.0, lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 27 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 28 - "drawer.tsx"
Cohesion: 0.29
Nodes (6): DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 29 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 30 - "sonner.tsx"
Cohesion: 0.29
Nodes (6): next-themes@^0.3.0, sonner@^1.5.0, next-themes, sonner, Toaster(), ToasterProps

### Community 31 - "accordion.tsx"
Cohesion: 0.50
Nodes (3): AccordionContent, AccordionItem, AccordionTrigger

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `SalesInterface.tsx`, `Button`, `sidebar.tsx`, `SalesInvoices.tsx`, `invoicePrinter.ts`, `react`, `lucide-react`, `hooks/use-toast.ts`, `utils.ts`, `class-variance-authority`, `carousel.tsx`, `alert-dialog.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `drawer.tsx`, `navigation-menu.tsx`, `accordion.tsx`, `scroll-area.tsx`?**
  _High betweenness centrality (0.266) - this node is a cross-community bridge._
- **Should `SalesInterface.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053763440860215055 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SalesInterface.tsx`, `Button`, `sidebar.tsx`, `SalesInvoices.tsx`, `cn`, `lucide-react`, `dependencies`, `hooks/use-toast.ts`, `package.json`, `utils.ts`, `class-variance-authority`, `carousel.tsx`, `alert-dialog.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `drawer.tsx`, `navigation-menu.tsx`, `accordion.tsx`, `scroll-area.tsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10506329113924051 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `SalesInterface.tsx`, `Button`, `sidebar.tsx`, `SalesInvoices.tsx`, `invoicePrinter.ts`, `react`, `cn`, `dependencies`, `hooks/use-toast.ts`, `package.json`, `utils.ts`, `carousel.tsx`, `alert-dialog.tsx`, `command.tsx`, `pagination.tsx`, `dropdown-menu.tsx`, `breadcrumb.tsx`, `navigation-menu.tsx`, `accordion.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06241519674355495 - nodes in this community are weakly interconnected._
- **Should `SalesInvoices.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09378531073446328 - nodes in this community are weakly interconnected._