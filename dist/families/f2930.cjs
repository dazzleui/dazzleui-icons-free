const {createElement}=require("react");
const {LinearMapsRoute}=require("../icons/LinearMapsRoute.cjs");
const styles={linear:LinearMapsRoute};
function Route({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Route=Route;
