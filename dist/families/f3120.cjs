const {createElement}=require("react");
const {LinearRestaurantRestaurantMenu}=require("../icons/LinearRestaurantRestaurantMenu.cjs");
const styles={linear:LinearRestaurantRestaurantMenu};
function RestaurantMenu({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RestaurantMenu=RestaurantMenu;
