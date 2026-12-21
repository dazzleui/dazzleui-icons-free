const {createElement}=require("react");
const {LinearSecurityKey}=require("../icons/LinearSecurityKey.cjs");
const styles={linear:LinearSecurityKey};
function Key({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Key=Key;
