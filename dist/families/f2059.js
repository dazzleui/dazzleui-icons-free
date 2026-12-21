import {createElement} from "react";
import {LinearBusinessTreasureChest} from "../icons/LinearBusinessTreasureChest.js";
const styles={linear:LinearBusinessTreasureChest};
function TreasureChest({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TreasureChest};
