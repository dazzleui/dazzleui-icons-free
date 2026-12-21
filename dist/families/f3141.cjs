const {createElement}=require("react");
const {LinearSecurityIdBadge}=require("../icons/LinearSecurityIdBadge.cjs");
const styles={linear:LinearSecurityIdBadge};
function IdBadge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.IdBadge=IdBadge;
