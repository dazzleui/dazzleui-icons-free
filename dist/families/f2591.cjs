const {createElement}=require("react");
const {LinearEnergyCloudSearch}=require("../icons/LinearEnergyCloudSearch.cjs");
const styles={linear:LinearEnergyCloudSearch};
function CloudSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudSearch=CloudSearch;
