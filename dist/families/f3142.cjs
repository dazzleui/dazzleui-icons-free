const {createElement}=require("react");
const {LinearSecurityIdCard}=require("../icons/LinearSecurityIdCard.cjs");
const styles={linear:LinearSecurityIdCard};
function IdCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.IdCard=IdCard;
