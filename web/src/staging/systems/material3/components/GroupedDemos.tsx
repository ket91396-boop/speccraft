import { Buttons, ButtonGroups, IconButtons, SplitButton, Checkbox, RadioButton, Switch, SegmentedButtons } from './ActionControls';
import { Tabs } from './ContentAndNavigation';
export function ButtonFamily() { return <div><Buttons /><ButtonGroups /><IconButtons /><SplitButton /></div>; }
export function ChoiceControls() { return <div><Checkbox /><RadioButton /><Switch /></div>; }
export function TabsAndSegments() { return <div><Tabs /><SegmentedButtons /></div>; }
