import {createElement} from "react";
import {LinearEditingCommand} from "../icons/LinearEditingCommand.js";
const styles={linear:LinearEditingCommand};
function Command({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Command};
