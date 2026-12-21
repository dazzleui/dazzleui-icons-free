const {createElement}=require("react");
const {LinearEcommerceBasketShoppingAlt}=require("../icons/LinearEcommerceBasketShoppingAlt.cjs");
const styles={linear:LinearEcommerceBasketShoppingAlt};
function BasketShoppingAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BasketShoppingAlt=BasketShoppingAlt;
