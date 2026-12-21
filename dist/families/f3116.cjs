const {createElement}=require("react");
const {LinearRestaurantForkKnife}=require("../icons/LinearRestaurantForkKnife.cjs");
const styles={linear:LinearRestaurantForkKnife};
function ForkKnife({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ForkKnife=ForkKnife;
