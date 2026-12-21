import {createElement} from "react";
import {LinearPeopleUserSearch} from "../icons/LinearPeopleUserSearch.js";
const styles={linear:LinearPeopleUserSearch};
function UserSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserSearch};
