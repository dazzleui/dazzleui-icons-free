import {createElement} from "react";
import {LinearMapsAnchor} from "../icons/LinearMapsAnchor.js";
const styles={linear:LinearMapsAnchor};
function Anchor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Anchor};
