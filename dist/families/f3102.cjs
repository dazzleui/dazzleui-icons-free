const {createElement}=require("react");
const {LinearPeopleUserRefreshAlt}=require("../icons/LinearPeopleUserRefreshAlt.cjs");
const styles={linear:LinearPeopleUserRefreshAlt};
function UserRefreshAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserRefreshAlt=UserRefreshAlt;
