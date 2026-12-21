const {createElement}=require("react");
const {LinearRestaurantWineGlass}=require("../icons/LinearRestaurantWineGlass.cjs");
const styles={linear:LinearRestaurantWineGlass};
function WineGlass({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WineGlass=WineGlass;
