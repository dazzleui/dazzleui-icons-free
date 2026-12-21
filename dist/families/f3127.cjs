const {createElement}=require("react");
const {LinearSecurityDoNotEnter}=require("../icons/LinearSecurityDoNotEnter.cjs");
const styles={linear:LinearSecurityDoNotEnter};
function DoNotEnter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DoNotEnter=DoNotEnter;
