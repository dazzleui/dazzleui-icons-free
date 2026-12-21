import {createElement} from "react";
import {LinearDevicesTabletAlt1} from "../icons/LinearDevicesTabletAlt1.js";
const styles={linear:LinearDevicesTabletAlt1};
function TabletAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TabletAlt1};
