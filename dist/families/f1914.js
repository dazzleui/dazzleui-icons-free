import {createElement} from "react";
import {LinearAutomotiveVan} from "../icons/LinearAutomotiveVan.js";
const styles={linear:LinearAutomotiveVan};
function Van({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Van};
