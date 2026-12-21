const {createElement}=require("react");
const {LinearPeopleUserSearch}=require("../icons/LinearPeopleUserSearch.cjs");
const styles={linear:LinearPeopleUserSearch};
function UserSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserSearch=UserSearch;
