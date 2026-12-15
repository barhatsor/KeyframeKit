
import type { DefaultTheme } from 'vitepress';
import type {
  NavigationJSON,
  NavigationItem as NavigationJSONItem
} from 'typedoc-plugin-markdown';

import navigationJSON from '../docs/reference/navigation.json' with { type: 'json' };


const navigationJSONItems: NavigationJSON = navigationJSON;

const sidebarItems = navigationJSONItems.map(convertItem);
export { sidebarItems as referenceNavigationItems };


function convertItem(inputItem: NavigationJSONItem): DefaultTheme.SidebarItem {
  const path = inputItem.path ?? undefined;
  const items = inputItem.children?.map(convertItem);

  const isCollapsible = path !== undefined && items !== undefined;
  let isCollapsed = isCollapsible ? false : undefined;
  if (inputItem.title === 'Deprecated') {
    isCollapsed = true;
  }

  const deprecatedBadge = (inputItem.isDeprecated ? ` <span class="deprecated"></span>` : ``);
  const text = `${inputItem.title}${deprecatedBadge}`;

  const outputItem: DefaultTheme.SidebarItem = {
    text,
    link: path,
    items,
    base: '/reference/',
    collapsed: isCollapsed
  };

  return outputItem;
}
