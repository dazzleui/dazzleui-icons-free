import {createElement} from "react";
import {LinearSpinnersSlashFlip} from "../icons/LinearSpinnersSlashFlip.js";
const styles={linear:LinearSpinnersSlashFlip};
function SlashFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SlashFlip};
