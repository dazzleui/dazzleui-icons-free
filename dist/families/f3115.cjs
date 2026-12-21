const {createElement}=require("react");
const {LinearRestaurantCloche}=require("../icons/LinearRestaurantCloche.cjs");
const styles={linear:LinearRestaurantCloche};
function Cloche({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cloche=Cloche;
