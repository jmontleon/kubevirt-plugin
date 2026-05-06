import React, {
  Dispatch,
  FC,
  KeyboardEvent,
  ReactNode,
  SetStateAction,
  useRef,
  useState,
} from 'react';

import { Menu, MenuContainer, MenuContent, MenuToggle } from '@patternfly/react-core';

type MenuHeightsType = {
  [id: string]: number;
};

type ComposableDrilldownMenuProps = {
  id?: string;
  isOpen: boolean;
  isScrollable?: boolean;
  scrollableMenuIDs?: string[];
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  toggleLabel: ReactNode | string;
};

const ComposableDrilldownSelect: FC<ComposableDrilldownMenuProps> = ({
  children,
  id = 'rootMenu',
  isOpen,
  isScrollable = false,
  scrollableMenuIDs = [],
  setIsOpen,
  toggleLabel,
}) => {
  const [activeMenu, setActiveMenu] = useState<string>(id);
  const [menuDrilledIn, setMenuDrilledIn] = useState<string[]>([]);
  const [drilldownPath, setDrilldownPath] = useState<string[]>([]);
  const [menuHeights, setMenuHeights] = useState<MenuHeightsType>({});
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);

  const onToggleClick = (ev?: React.MouseEvent) => {
    ev?.stopPropagation(); // Stop handleClickOutside from handling
    setIsOpen(!isOpen);
    setMenuDrilledIn([]);
    setDrilldownPath([]);
    setActiveMenu(id);
  };

  const drillIn = (
    _event: KeyboardEvent | React.MouseEvent,
    fromMenuId: string,
    toMenuId: string,
    pathId: string,
  ) => {
    setMenuDrilledIn([...menuDrilledIn, fromMenuId]);
    setDrilldownPath([...drilldownPath, pathId]);
    setActiveMenu(toMenuId);
  };

  const drillOut = (_event: KeyboardEvent | React.MouseEvent, toMenuId: string) => {
    setMenuDrilledIn(menuDrilledIn.slice(0, menuDrilledIn.length - 1));
    setDrilldownPath(drilldownPath.slice(0, drilldownPath.length - 1));
    setActiveMenu(toMenuId);
  };

  const setHeight = (menuId: string, height: number) => {
    if (!menuHeights[menuId] || (menuId !== id && menuHeights[menuId] !== height)) {
      setMenuHeights((prev) => ({
        ...prev,
        [menuId]: height,
      }));
    }
  };

  return (
    <MenuContainer
      menu={
        <Menu
          activeMenu={activeMenu}
          containsDrilldown
          drilldownItemPath={drilldownPath}
          drilledInMenus={menuDrilledIn}
          id={id}
          isScrollable={isScrollable || scrollableMenuIDs.includes(activeMenu)}
          onDrillIn={drillIn}
          onDrillOut={drillOut}
          onGetMenuHeight={setHeight}
          ref={menuRef}
        >
          <MenuContent menuHeight={`${menuHeights[activeMenu]}px`}>
            <Menu>{children}</Menu>
          </MenuContent>
        </Menu>
      }
      toggle={
        <MenuToggle isExpanded={isOpen} isFullWidth onClick={onToggleClick} ref={toggleRef}>
          {toggleLabel}
        </MenuToggle>
      }
      isOpen={isOpen}
      menuRef={menuRef}
      onOpenChange={(open) => { if (!open) { setIsOpen(false); setMenuDrilledIn([]); setDrilldownPath([]); setActiveMenu(id); } }}
      popperProps={{ appendTo: document.getElementById('tab-modal') || undefined, direction: 'up' }}
      toggleRef={toggleRef}
    />
  );
};

export default ComposableDrilldownSelect;
