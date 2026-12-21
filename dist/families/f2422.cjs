const {createElement}=require("react");
const {LinearEcommerceCartXmark}=require("../icons/LinearEcommerceCartXmark.cjs");
const styles={linear:LinearEcommerceCartXmark};
function CartXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CartXmark=CartXmark;
