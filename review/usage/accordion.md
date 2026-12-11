import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from "@ui-sdk/react/accordion"

<Accordion defaultValue={["item-1"]} className="eu-accordion">
  <AccordionItem value="item-1" className="eu-acc-item">
    <AccordionHeader className="eu-acc-header">
      <AccordionTrigger className="eu-acc-trigger">Title</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="eu-acc-panel">Content</AccordionPanel>
  </AccordionItem>
</Accordion>