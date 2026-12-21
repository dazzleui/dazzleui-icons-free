import {createElement} from "react";
import {LinearPeopleUserAlt1} from "../icons/LinearPeopleUserAlt1.js";
const styles={linear:LinearPeopleUserAlt1};
function UserAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserAlt1};
