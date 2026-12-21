const {createElement}=require("react");
const {LinearEcommerceCartArrowDown}=require("../icons/LinearEcommerceCartArrowDown.cjs");
const styles={linear:LinearEcommerceCartArrowDown};
function CartArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CartArrowDown=CartArrowDown;
