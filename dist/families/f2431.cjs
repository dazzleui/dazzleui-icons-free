const {createElement}=require("react");
const {LinearEcommerceStarExclamation}=require("../icons/LinearEcommerceStarExclamation.cjs");
const styles={linear:LinearEcommerceStarExclamation};
function StarExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarExclamation=StarExclamation;
