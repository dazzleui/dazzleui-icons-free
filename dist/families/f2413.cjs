const {createElement}=require("react");
const {LinearEcommerceBasketShopping}=require("../icons/LinearEcommerceBasketShopping.cjs");
const styles={linear:LinearEcommerceBasketShopping};
function BasketShopping({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BasketShopping=BasketShopping;
