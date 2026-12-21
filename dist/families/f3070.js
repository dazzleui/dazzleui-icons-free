import {createElement} from "react";
import {LinearPeopleBookUser} from "../icons/LinearPeopleBookUser.js";
const styles={linear:LinearPeopleBookUser};
function BookUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BookUser};
