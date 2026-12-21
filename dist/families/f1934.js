import {createElement} from "react";
import {LinearBuildingsChimney} from "../icons/LinearBuildingsChimney.js";
const styles={linear:LinearBuildingsChimney};
function Chimney({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Chimney};
