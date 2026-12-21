import {createElement} from "react";
import {LinearPeopleUserXmarkAlt1} from "../icons/LinearPeopleUserXmarkAlt1.js";
const styles={linear:LinearPeopleUserXmarkAlt1};
function UserXmarkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserXmarkAlt1};
