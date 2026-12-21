const {createElement}=require("react");
const {LinearRestaurantForkSpoon}=require("../icons/LinearRestaurantForkSpoon.cjs");
const styles={linear:LinearRestaurantForkSpoon};
function ForkSpoon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ForkSpoon=ForkSpoon;
