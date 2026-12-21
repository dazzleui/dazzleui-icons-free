const {createElement}=require("react");
const {LinearMapsSearch}=require("../icons/LinearMapsSearch.cjs");
const styles={linear:LinearMapsSearch};
function Search({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Search=Search;
