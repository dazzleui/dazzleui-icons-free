const {createElement}=require("react");
const {LinearEcommerceCartMinus}=require("../icons/LinearEcommerceCartMinus.cjs");
const styles={linear:LinearEcommerceCartMinus};
function CartMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CartMinus=CartMinus;
