const {createElement}=require("react");
const {LinearEcommerceCartPlus}=require("../icons/LinearEcommerceCartPlus.cjs");
const styles={linear:LinearEcommerceCartPlus};
function CartPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CartPlus=CartPlus;
