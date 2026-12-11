import { Tabs, TabsList, TabsTab, TabsPanel } from "@ui-sdk/react/tabs"

<Tabs defaultValue="tab-1" className="eu-tabs">
  <TabsList className="eu-tablist">
    <TabsTab value="tab-1" className="eu-tab">01 FEED</TabsTab>
  </TabsList>
  <TabsPanel value="tab-1" className="eu-tabpanel">Panel</TabsPanel>
</Tabs>