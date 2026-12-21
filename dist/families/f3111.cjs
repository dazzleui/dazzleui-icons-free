const {createElement}=require("react");
const {LinearPeopleUserXmarkAlt}=require("../icons/LinearPeopleUserXmarkAlt.cjs");
const styles={linear:LinearPeopleUserXmarkAlt};
function UserXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserXmarkAlt=UserXmarkAlt;
