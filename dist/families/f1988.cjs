const {createElement}=require("react");
const {LinearBuildingsShop}=require("../icons/LinearBuildingsShop.cjs");
const styles={linear:LinearBuildingsShop};
function Shop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Shop=Shop;
