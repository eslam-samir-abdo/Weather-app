import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";

let cancelAxios = null;
export const fetchWeather =  createAsyncThunk("weatherApi/fetchWather" , async() => {   
        console.log("calling fetch weather") 
		const response = await axios.get("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/30.2047%2C31.0706?unitGroup=us&key=EQGXL6RWD5GG4XGNCNYPBSK3K&contentType=json",
 				{
					cancelToken: new axios.CancelToken((c) => {
						cancelAxios = c;
					}),
				},    
                // handle success
                
			)    
            const responseTemp = Math.round(response.data.days[0].temp)           
            const min = Math.round(response.data.days[0].tempmin);
            const max = Math.round(response.data.days[0].tempmax);
            const description = response.data.days[0].icon;
            // setTemp({
            // 	number: responseTemp,
            // 	min: min,
            // 	max: max,
            // 	description: description,
            // });
            return {number : responseTemp, min , max , description}
})             


export const weatherApiSlice = createSlice({
    name: 'weatherApi',
    initialState: {
        value: 0,
        weather: {},
        isLoading: false
    },
    reducers: {
        changeResult: (state, action) => {
            state.result = "changed"
        }
    },
    extraReducers(builder){
        builder.addCase(fetchWeather.pending, ( state, action ) => {
            console.log("recived weatherApi/fetchWather/pending")
            console.log("======================================")
            console.log(state , action)
            state.isLoading = true
        }).addCase(fetchWeather.fulfilled, (state , action) =>{
            state.isLoading = false
            state.weather = action.payload
        }).addCase(fetchWeather.rejected, (state , action) =>{
            state.isLoading = false
        })
    }
})

export const {changeResult} = weatherApiSlice.actions;

export default weatherApiSlice.reducer