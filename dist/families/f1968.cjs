const {createElement}=require("react");
const {LinearBuildingsHouseSmile}=require("../icons/LinearBuildingsHouseSmile.cjs");
const styles={linear:LinearBuildingsHouseSmile};
function HouseSmile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseSmile=HouseSmile;
